from typing import Optional
from decimal import Decimal
from sqlmodel import SQLModel, Field
from sqlalchemy import Column, Numeric


class Product(SQLModel, table=True):
    """
    Basic product model for SQLModel / SQLAlchemy.
    """

    id: Optional[int] = Field(default=None, primary_key=True)
    name: str = Field(index=True)
    description: Optional[str] = Field(default=None)
    price: Decimal = Field(default=0.0, sa_column=Column(Numeric(10, 2)))
    stock: int = Field(default=0)


class ProductCreate(SQLModel):
    """
    Model for creating a new product.
    """

    name: str
    description: Optional[str] = None
    price: Decimal = 0.0
    stock: int = 0


class ProductUpdate(SQLModel):
    """
    Model for updating an existing product.
    """

    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[Decimal] = None
    stock: Optional[int] = None