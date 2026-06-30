import requests
import logging

logger = logging.getLogger(__name__)

class LCSCClient:
    def __init__(self):
        # Unofficial public LCSC search endpoint used by JLCPCB ecosystem
        self.search_url = "https://wmsc.lcsc.com/wmsc/search/global"

    def get_component_data(self, part_number: str) -> dict:
        payload = {
            "keyword": part_number,
            "currentPage": 1,
            "pageSize": 10
        }
        
        try:
            # We add a generic user agent so LCSC doesn't block the request immediately
            headers = {"User-Agent": "Mozilla/5.0"}
            response = requests.post(self.search_url, json=payload, headers=headers, timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                results = data.get("result", {}).get("productDetailList", [])
                
                if results:
                    prod = results[0]
                    return {
                        "lifecycle_status": "Active" if prod.get("isEnvironmentMaterial") else "Unknown",
                        "stock_quantity": int(prod.get("stockNumber", 0)),
                        "unit_price": float(prod.get("productPriceList", [{}])[0].get("productPrice", 0.0)),
                        "found": True
                    }
        except Exception as e:
            logger.error(f"LCSC API error for {part_number}: {e}")
            
        return {"found": False}
