#!/usr/bin/python3
"""
initialize the models package
"""

from os import getenv


storage_t = getenv("BCV_TYPE_STORAGE", "db")
if storage_t != "db":
	storage_t = "db"

from app.models.engine.db_storage import DBstorage
storage = DBstorage()
storage.reload()
