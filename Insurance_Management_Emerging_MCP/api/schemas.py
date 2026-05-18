from pydantic import BaseModel
from typing import List, Optional

class PolicyBase(BaseModel):
    policy_type: str
    title: str
    premium: str
    sum_assured: str
    term: str

class PolicyCreate(PolicyBase):
    pass

class Policy(PolicyBase):
    id: int
    customer_id: int
    policy_number: str
    start_date: str
    next_due: str

    class Config:
        from_attributes = True

class CustomerBase(BaseModel):
    name: str
    email: str
    address: str
    contact_number: str
    nominee_name: str
    relationship: str

class CustomerCreate(CustomerBase):
    password: str

class Customer(CustomerBase):
    id: int
    policies: List[Policy] = []

    class Config:
        from_attributes = True
