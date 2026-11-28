
import os

from sqlalchemy import create_engine, URL
from sqlalchemy.orm import declarative_base, sessionmaker


# SQLite is used by automated tests.
# If DATABASE_URL is explicitly set to SQLite, use it.
test_database_url = os.getenv("DATABASE_URL")

if test_database_url and test_database_url.startswith("sqlite"):
    database_url = test_database_url
    connect_args = {"check_same_thread": False}

else:
    # Read MySQL credentials separately.
    # URL.create safely handles special characters such as @ in passwords.
    db_host = os.getenv("DB_HOST", "127.0.0.1")
    db_port = int(os.getenv("DB_PORT", "3306"))
    db_name = os.getenv("DB_NAME", "caremate_db")
    db_user = os.getenv("DB_USER", "caremate_user")
    db_password = os.getenv(
        "DB_PASSWORD",
        "caremate_dev_password"
    )

    database_url = URL.create(
        drivername="mysql+pymysql",
        username=db_user,
        password=db_password,
        host=db_host,
        port=db_port,
        database=db_name,
    )

    connect_args = {}


engine = create_engine(
    database_url,
    pool_pre_ping=True,
    connect_args=connect_args,
)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)

Base = declarative_base()


def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()
