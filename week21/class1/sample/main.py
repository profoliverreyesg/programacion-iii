from fastapi import FastAPI
from typing import List

from models import Product, ProductCreate, ProductUpdate

app = FastAPI()


@app.get("/")
def read_root():
    return {"Hello": "World"}


products: List[Product] = []

@app.post("/products")
def create_product(product: ProductCreate):
    data = product.model_dump()
    data["id"] = len(products) + 1
    new_product = Product(**data)
    products.append(new_product)
    return new_product


@app.get("/products")
def read_products():
    return products

@app.get("/products/{product_id}")
def read_product(product_id: int):
    for product in products:
        if product.id == product_id:
            return product
    return {"error": "Product not found"}

@app.put("/products/{product_id}")
def update_product(product_id: int, updated_product: Product):
    for index, product in enumerate(products):
        if product.id == product_id:
            products[index] = updated_product
            return updated_product
    return {"error": "Product not found"}

@app.delete("/products/{product_id}")
def delete_product(product_id: int):
    for index, product in enumerate(products):
        if product.id == product_id:
            del products[index]
            return {"message": "Product deleted"}
    return {"error": "Product not found"}