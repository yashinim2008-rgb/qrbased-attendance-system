import os
from dotenv import load_dotenv

load_dotenv()

class Config:

    MONGO_URI = os.getenv("MONGO_URI")

    DATABASE_NAME = os.getenv("DATABASE_NAME")

    TWILIO_SID = os.getenv("TWILIO_SID")

    TWILIO_AUTH_TOKEN = os.getenv("TWILIO_AUTH_TOKEN")

    TWILIO_PHONE = os.getenv("TWILIO_PHONE")