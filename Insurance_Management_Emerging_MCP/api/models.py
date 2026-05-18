from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship as db_relationship
from database import Base

class Customer(Base):
    __tablename__ = "customers"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    password = Column(String)
    address = Column(String)
    contact_number = Column(String)
    nominee_name = Column(String)
    relationship = Column(String)

    policies = db_relationship("Policy", back_populates="customer")


class Policy(Base):
    __tablename__ = "policies"

    id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(Integer, ForeignKey("customers.id"))
    policy_number = Column(String, unique=True, index=True)
    policy_type = Column(String)
    start_date = Column(String)
    sum_assured = Column(String)
    premium = Column(String)
    term = Column(String)
    title = Column(String)
    next_due = Column(String)

    customer = db_relationship("Customer", back_populates="policies")
