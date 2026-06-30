import asyncio
from services.engineering.main import analyze_circuit

async def main():
    print("Testing NodeLab Engineering Engine (NEE) API...")
    response = await analyze_circuit()
    print(f"\nStatus: {response.status}")
    print("\nRule Results:")
    for result in response.results:
        status_symbol = "[PASS]" if result.passed else "[FAIL]"
        print(f"{status_symbol} [{result.severity.upper()}] {result.rule_name}: {result.message}")

if __name__ == "__main__":
    asyncio.run(main())
