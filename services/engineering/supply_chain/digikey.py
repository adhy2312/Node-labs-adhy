import os
import requests
import logging

logger = logging.getLogger(__name__)

class DigiKeyClient:
    def __init__(self):
        self.client_id = os.getenv("DIGIKEY_CLIENT_ID")
        self.client_secret = os.getenv("DIGIKEY_CLIENT_SECRET")
        self.token_url = "https://api.digikey.com/v1/oauth2/token"
        self.search_url = "https://api.digikey.com/Search/v3/Products/Keyword"
        self._access_token = None

    def _authenticate(self):
        if not self.client_id or not self.client_secret:
            logger.warning("DigiKey credentials missing. Returning mock data.")
            return False

        payload = {
            "client_id": self.client_id,
            "client_secret": self.client_secret,
            "grant_type": "client_credentials"
        }
        try:
            response = requests.post(self.token_url, data=payload, timeout=5)
            response.raise_for_status()
            self._access_token = response.json().get("access_token")
            return True
        except Exception as e:
            logger.error(f"DigiKey auth failed: {e}")
            return False

    def get_component_data(self, part_number: str) -> dict:
        if not self._access_token and not self._authenticate():
            return self._mock_data(part_number)

        headers = {
            "Authorization": f"Bearer {self._access_token}",
            "X-DIGIKEY-Client-Id": self.client_id,
            "Content-Type": "application/json"
        }
        payload = {
            "Keywords": part_number,
            "RecordCount": 1
        }
        
        try:
            response = requests.post(self.search_url, json=payload, headers=headers, timeout=10)
            response.raise_for_status()
            data = response.json()
            if data.get("Products"):
                prod = data["Products"][0]
                return {
                    "lifecycle_status": prod.get("ProductStatus", "Active"),
                    "stock_quantity": prod.get("QuantityAvailable", 0),
                    "unit_price": prod.get("UnitPrice", 0.0),
                    "found": True
                }
        except Exception as e:
            logger.error(f"DigiKey API error for {part_number}: {e}")
            
        return {"found": False}

    def _mock_data(self, part_number: str) -> dict:
        # Provide realistic mock data if API keys aren't set yet (for local dev)
        is_eol = "STM32" in part_number # Simulate shortage
        return {
            "lifecycle_status": "Obsolete" if is_eol else "Active",
            "stock_quantity": 0 if is_eol else 5000,
            "unit_price": 4.50 if is_eol else 0.12,
            "found": True
        }
