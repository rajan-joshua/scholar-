import os
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI")

client = None
db = None


def connect_db():
    global client, db
    try:
        client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=5000)
        client.admin.command("ping")
        db = client.get_database("scholarconnect")
        print("✅ ML service connected to MongoDB")
        return db
    except Exception as e:
        print(f"❌ ML service failed to connect to MongoDB: {e}")
        return None


def get_db():
    global db
    if db is None:
        return connect_db()
    return db
