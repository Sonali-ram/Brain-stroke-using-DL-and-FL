import requests
import json

def test_api():
    # Test the ping endpoint
    try:
        response = requests.get("http://localhost:8001/ping")
        print("Ping endpoint test:")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {json.dumps(response.json(), indent=2)}")
        print()
    except Exception as e:
        print(f"Ping endpoint test failed: {e}")
        print()

    # Test the root endpoint
    try:
        response = requests.get("http://localhost:8001/")
        print("Root endpoint test:")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {json.dumps(response.json(), indent=2)}")
        print()
    except Exception as e:
        print(f"Root endpoint test failed: {e}")
        print()

if __name__ == "__main__":
    print("Testing NeuroXVision Backend API")
    print("=" * 40)
    test_api()
    print("API tests completed!")