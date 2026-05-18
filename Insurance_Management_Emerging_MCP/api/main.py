from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import models, schemas
from database import SessionLocal, engine
from datetime import datetime
from dateutil.relativedelta import relativedelta
import random

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Insurance Management API")

# Setup CORS to allow React frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this!
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency to get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/customers/", response_model=schemas.Customer)
def create_customer(customer: schemas.CustomerCreate, db: Session = Depends(get_db)):
    # Check if email exists
    db_customer = db.query(models.Customer).filter(models.Customer.email == customer.email).first()
    if db_customer:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Check if contact exists
    db_customer = db.query(models.Customer).filter(models.Customer.contact_number == customer.contact_number).first()
    if db_customer:
        raise HTTPException(status_code=400, detail="Contact number already registered")

    new_customer = models.Customer(**customer.dict())
    db.add(new_customer)
    db.commit()
    db.refresh(new_customer)
    return new_customer

@app.get("/customers/", response_model=list[schemas.Customer])
def read_customers(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    customers = db.query(models.Customer).offset(skip).limit(limit).all()
    return customers

@app.get("/customers/{customer_id}", response_model=schemas.Customer)
def read_customer(customer_id: int, db: Session = Depends(get_db)):
    db_customer = db.query(models.Customer).filter(models.Customer.id == customer_id).first()
    if db_customer is None:
        raise HTTPException(status_code=404, detail="Customer not found")
    return db_customer

@app.post("/customers/{customer_id}/policies/", response_model=schemas.Policy)
def create_policy_for_customer(customer_id: int, policy: schemas.PolicyCreate, db: Session = Depends(get_db)):
    # Validate customer
    db_customer = db.query(models.Customer).filter(models.Customer.id == customer_id).first()
    if not db_customer:
        raise HTTPException(status_code=404, detail="Customer not found")
    
    # Generate policy logic (similar to C#)
    policy_num = str(random.randint(1000000, 9999999))
    start_dt = datetime.now()
    term_years = int(policy.term.split()[0]) if " " in policy.term else int(policy.term)
    # Next due date logic: just using 1 month out as per original C# code
    next_due_dt = start_dt + relativedelta(months=1)
    
    db_policy = models.Policy(
        customer_id=customer_id,
        policy_number=policy_num,
        policy_type=policy.policy_type,
        start_date=start_dt.strftime("%Y-%m-%d"),
        sum_assured=policy.sum_assured,
        premium=policy.premium,
        term=str(term_years),
        title=policy.title,
        next_due=next_due_dt.strftime("%Y-%m-%d")
    )
    
    db.add(db_policy)
    db.commit()
    db.refresh(db_policy)
    return db_policy
