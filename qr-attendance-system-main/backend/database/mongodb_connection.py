from pymongo import MongoClient
from config import Config

client = MongoClient(Config.MONGO_URI)

db = client[Config.DATABASE_NAME]

teachers_collection = db["teachers"]

students_collection = db["students"]

attendance_collection = db["attendance"]

attendance_session_collection = db["attendance_sessions"]