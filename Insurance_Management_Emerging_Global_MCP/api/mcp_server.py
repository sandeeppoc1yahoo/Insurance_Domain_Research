from mcp.server.fastmcp import FastMCP
from sqlalchemy.orm import Session
import models, schemas
from database import SessionLocal, engine
from datetime import datetime
from dateutil.relativedelta import relativedelta
import random

# Ensure DB tables are created
models.Base.metadata.create_all(bind=engine)

# Create an MCP server
mcp = FastMCP("Insurance Management")

import contextlib

@contextlib.contextmanager
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@mcp.tool()
def get_all_customers(skip: int = 0, limit: int = 100) -> list[dict]:
    """Retrieve a list of all customers."""
    with get_db() as db:
        customers = db.query(models.Customer).offset(skip).limit(limit).all()
        
        # Try Pydantic V2 or V1 methods gracefully
        result = []
        for c in customers:
            try:
                result.append(schemas.Customer.model_validate(c).model_dump())
            except AttributeError:
                result.append(schemas.Customer.from_orm(c).dict())
        return result

@mcp.tool()
def get_customer_by_id(customer_id: int) -> dict:
    """Retrieve details for a specific customer by ID, including their policies."""
    with get_db() as db:
        customer = db.query(models.Customer).filter(models.Customer.id == customer_id).first()
        if not customer:
            return {"error": f"Customer with ID {customer_id} not found"}
            
        try:
            return schemas.Customer.model_validate(customer).model_dump()
        except AttributeError:
            return schemas.Customer.from_orm(customer).dict()

@mcp.tool()
def add_customer(name: str, email: str, address: str, contact_number: str, nominee_name: str, relationship: str, password: str) -> dict:
    """Register a new customer."""
    with get_db() as db:
        # Check if email exists
        if db.query(models.Customer).filter(models.Customer.email == email).first():
            return {"error": "Email already registered"}
        # Check if contact exists
        if db.query(models.Customer).filter(models.Customer.contact_number == contact_number).first():
            return {"error": "Contact number already registered"}

        new_customer = models.Customer(
            name=name, 
            email=email, 
            address=address,
            contact_number=contact_number,
            nominee_name=nominee_name,
            relationship=relationship,
            password=password
        )
        db.add(new_customer)
        db.commit()
        db.refresh(new_customer)
        
        try:
            return schemas.Customer.model_validate(new_customer).model_dump()
        except AttributeError:
            return schemas.Customer.from_orm(new_customer).dict()

@mcp.tool()
def add_policy_to_customer(customer_id: int, policy_type: str, sum_assured: str, premium: str, term_years: str, title: str) -> dict:
    """Create a new policy for an existing customer. sum_assured and premium should be strings (e.g., '100000', '500'). term_years should be string (e.g. '10 Years')"""
    with get_db() as db:
        customer = db.query(models.Customer).filter(models.Customer.id == customer_id).first()
        if not customer:
            return {"error": f"Customer with ID {customer_id} not found"}
        
        policy_num = str(random.randint(1000000, 9999999))
        start_dt = datetime.now()
        term_val = int(term_years.split()[0]) if " " in term_years else int(term_years)
        next_due_dt = start_dt + relativedelta(months=1)
        
        new_policy = models.Policy(
            customer_id=customer_id,
            policy_number=policy_num,
            policy_type=policy_type,
            start_date=start_dt.strftime("%Y-%m-%d"),
            sum_assured=sum_assured,
            premium=premium,
            term=str(term_val),
            title=title,
            next_due=next_due_dt.strftime("%Y-%m-%d")
        )
        db.add(new_policy)
        db.commit()
        db.refresh(new_policy)
        
        try:
            return schemas.Policy.model_validate(new_policy).model_dump()
        except AttributeError:
            return schemas.Policy.from_orm(new_policy).dict()

if __name__ == "__main__":
    import os
    import sys
    
    # Read transport from environment variable or command line argument
    transport = os.getenv("MCP_TRANSPORT", "stdio")
    if len(sys.argv) > 1 and sys.argv[1] in ["stdio", "sse", "streamable-http"]:
        transport = sys.argv[1]
        
    print(f"Starting MCP server with transport: {transport}")
    mcp.run(transport=transport)
