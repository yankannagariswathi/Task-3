"""
Database configuration and connection
"""
import os
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import MongoClient
import logging
from dotenv import load_dotenv

load_dotenv()

logger = logging.getLogger(__name__)

# MongoDB configuration
MONGODB_URL = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
DATABASE_NAME = os.getenv("DATABASE_NAME", "skill_matcher_db")

class Database:
    client: AsyncIOMotorClient = None
    database = None

database = Database()

async def get_database() -> AsyncIOMotorClient:
    return database.database

async def connect_to_mongo():
    """Create database connection"""
    try:
        database.client = AsyncIOMotorClient(MONGODB_URL)
        database.database = database.client[DATABASE_NAME]

        # Test connection
        await database.client.admin.command('ping')
        logger.info(f"Connected to MongoDB at {MONGODB_URL}")

    except Exception as e:
        logger.error(f"Could not connect to MongoDB: {e}")
        raise

async def close_mongo_connection():
    """Close database connection"""
    if database.client:
        database.client.close()
        logger.info("Disconnected from MongoDB")

# Collections
COLLECTIONS = {
    'users': 'users',
    'resumes': 'resumes', 
    'job_descriptions': 'job_descriptions',
    'analyses': 'analyses',
    'recommendations': 'recommendations'
}
