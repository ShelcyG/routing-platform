import requests
import os

# Supabase GraphQL endpoint
SUPABASE_URL = os.environ.get("SUPABASE_URL")  # e.g., https://xyzcompany.supabase.co/graphql/v1
SUPABASE_KEY = os.environ.get("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV4b2RoYnN5ZW11a3p0YnR3eG9lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkwMDI1MjYsImV4cCI6MjA3NDU3ODUyNn0.Kx0T-2XrzQKZtoFBxDGuKx8wlHt6g9db0VYfdjI887Y")  # Supabase service role key

# GraphQL query
query = """
query getUserPreference {
  user_preferences(where: {user_id: {_eq: "test"}}) {
    id
    user_id
    preferred_mode
  }
}
"""

# Set headers
headers = {
    "apikey": SUPABASE_KEY,
    "Authorization": f"Bearer {SUPABASE_KEY}",
    "Content-Type": "application/json"
}

# Make POST request
response = requests.post(url=SUPABASE_URL,
    json={"query": query},
    headers=headers
)

# Print response
if response.status_code == 200:
    print("Data fetched successfully:")
    print(response.json())
else:
    print(f"Error: {response.status_code}")
    print(response.text)
