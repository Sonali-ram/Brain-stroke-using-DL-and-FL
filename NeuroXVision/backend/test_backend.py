import requests
import json

def test_ping():
    """Test the ping endpoint"""
    try:
        response = requests.get("http://localhost:8000/ping")
        print("Ping test:")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        print()
    except Exception as e:
        print(f"Ping test failed: {e}")
        print()

def test_root():
    """Test the root endpoint"""
    try:
        response = requests.get("http://localhost:8000/")
        print("Root endpoint test:")
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        print()
    except Exception as e:
        print(f"Root endpoint test failed: {e}")
        print()

if __name__ == "__main__":
    print("Testing NeuroXVision Backend")
    print("=" * 30)
    test_ping()
    test_root()
    print("Backend tests completed!")