import os
from supabase import create_client, Client

url: str = "https://exodhbsyemukztbtwxoe.supabase.co"
key: str = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV4b2RoYnN5ZW11a3p0YnR3eG9lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTkwMDI1MjYsImV4cCI6MjA3NDU3ODUyNn0.Kx0T-2XrzQKZtoFBxDGuKx8wlHt6g9db0VYfdjI887Y"
supabase: Client = create_client(url, key)

def get_all_user_preferences():
    try:
        response = supabase.table("user_preferences").select("*").execute()
        if response.data:
            return response.data   # list of dicts (rows)
        else:
            print("No records found or table is empty.")
            return []
    except Exception as e:
        print("Error fetching user_preferences:", e)
        return []

if __name__ == "__main__":
    prefs = get_all_user_preferences()
    print("User Preferences:", prefs)