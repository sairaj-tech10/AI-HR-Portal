
from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel
from prometheus_fastapi_instrumentator import Instrumentator

from database import engine, Base, get_db
from models import Employee


class EmployeeCreate(BaseModel):
    name: str
    department: str
    role: str
    status: str = "Active"


app = FastAPI(
    title="AI HR Portal API",
    description="Employee and HR Management System",
    version="1.0.0"
)

# Prometheus Metrics
Instrumentator().instrument(app).expose(app)


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Create database tables
Base.metadata.create_all(bind=engine)


# Insert demo employees if table is empty
db = next(get_db())
try:
    if db.query(Employee).count() == 0:
        demo_employees = [
            Employee(name="Rahul Sharma", department="Engineering", role="Software Engineer", status="Active"),
            Employee(name="Priya Patil", department="Human Resources", role="HR Executive", status="Active"),
            Employee(name="Amit Verma", department="Finance", role="Accountant", status="On Leave"),
            Employee(name="Sneha Joshi", department="Engineering", role="DevOps Engineer", status="Active")
        ]
        db.add_all(demo_employees)
        db.commit()
finally:
    db.close()


@app.get("/")
def home():
    return {
        "message": "AI HR Portal Backend is Running",
        "status": "success"
    }


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.get("/employees")
def employees(db: Session = Depends(get_db)):
    return db.query(Employee).all()


@app.post("/employees")
def add_employee(
    employee: EmployeeCreate,
    db: Session = Depends(get_db)
):
    new_employee = Employee(
        name=employee.name,
        department=employee.department,
        role=employee.role,
        status=employee.status
    )

    db.add(new_employee)
    db.commit()
    db.refresh(new_employee)

    return new_employee
