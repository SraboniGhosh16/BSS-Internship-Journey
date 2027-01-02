from pydantic import BaseModel, Field, model_validator
from typing import Optional

# - BaseModel: The base class used to create Pydantic models.
# - Field: Allows us to add validation rules and default values to individual fields.
# - model_validator: Allows us to validate multiple fields together.
# - Optional: Indicates that a value can be of a specified type or None.

# Product Search Response (GET)
class ProductResponse(BaseModel):
    product_id: str
    name: str
    category: str
    price: float
    stock_qty: int


# Recommendation Request (GET)
class RecommendRequest(BaseModel):
    query: Optional[str] = Field(default=None, min_length=2, max_length=500)
    product_id: Optional[str] = None
    top_k: int = Field(default=5, ge=1, le=50)
    max_price: Optional[float] = Field(default=None, gt=0)    # ge: greater-than equal, gt:greater than

    # Validate in query OR product_id is present
    @model_validator(mode="after")
    def check_query_or_product_id(self):
        if not self.query and not self.product_id:
            raise ValueError("Either query or product_id must be provided.")
        return self


# Recommendation Response (Pydantic response models)
class RecommendationResponse(BaseModel):
    product_id: str
    name: str
    price: float
    similarity_score: float


# Chat Request (POST)
class ChatRequest(BaseModel):
    message: str = Field(min_length=2, max_length=500)
    history: list[dict] = Field(default_factory=list)    # default_factory=list creates a new empty list for every request


# Chat Response (Pydantic response models)
class ChatResponse(BaseModel):
    reply: str
    product_ids: list[str]


# Health Response (GET)
class HealthResponse(BaseModel):
    status: str
    data_loaded: bool
    llm_configured: bool


# Stock Alert Response (GET)
class StockAlertResponse(BaseModel):
    product_id: str
    stock_qty: int
    avg_daily_sales: float
    days_left: Optional[float]
    status: str