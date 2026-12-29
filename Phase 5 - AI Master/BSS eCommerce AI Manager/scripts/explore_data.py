import pandas as pd

# Load the products dataset
df = pd.read_csv("data/products.csv")

# Random practices
print("\n========== PRODUCTS.CSV ==========")
# Display the first five products
print("\n--- FIRST FIVE PRODUCTS ---")
print(df.head(5))

# Display the last five products
print("\n--- LAST FIVE PRODUCTS ---")
print(df.tail(5))

# Display dataset shape/dimensions
print("\n--- DATASET SHAPE ---")
print(df.shape)

# Display column names and data types
print("\n--- DATASET INFORMATION ---")
df.info()

# Display unique categories namea
print("\n--- NAMES OF CATEGORIES ---")
print(df["category"].unique())

# Count unique categories number
print("\n--- NUMBER OF CATEGORIES ---")
print(df["category"].nunique())

# Count products in each category
print("\n--- CATEGORY COUNTS ---")
print(df["category"].value_counts())

# Find out-of-stock products
print("\n--- OUT-OF-STOCK PRODUCTS ---")
print(df[df["stock_qty"] == 0][["product_id", "name"]])

# Find low-stock products (1–5 units)
print("\n--- LOW-STOCK PRODUCTS ---")
print(df[df["stock_qty"].between(1, 5)][["product_id", "name", "stock_qty"]])

# Check missing values
print("\n--- MISSING VALUES ---")
print(df.isnull().sum())

# Check duplicate product IDs
print("\n--- DUPLICATE PRODUCT IDs ---")
print(df["product_id"].duplicated().sum())

# Display price statistics
print("\n--- PRICE STATISTICS (BDT) ---")
print(df["price"].describe())


# Cross check the products.csv file with the requirements from the Phase 5 instructions
# Validate product IDs
print("\n--- PRODUCT ID VALIDATION ---")
print("Unique IDs:", df["product_id"].nunique())
print("Duplicate IDs:", df["product_id"].duplicated().sum())

# Validate product prices
print("\n--- PRICE VALIDATION ---")
print("Prices below BDT 300:", (df["price"] < 300).sum())
print("Prices above BDT 60000:", (df["price"] > 60000).sum())
print("Invalid prices:", (df["price"] <= 0).sum())

# Validate stock quantities
print("\n--- STOCK VALIDATION ---")
print("Negative stock quantities:", (df["stock_qty"] < 0).sum())

# Check empty text fields
print("\n--- EMPTY TEXT FIELDS ---")
text_columns = ["product_id", "name", "category", "color", "tags", "description"]

for column in text_columns:
    empty_count = df[column].astype("string").str.strip().eq("").sum()
    print(f"{column}: {empty_count}")

# Check category names
print("\n--- CATEGORY VALIDATION ---")
expected_categories = [
    "Footwear",
    "Electronics",
    "Home",
    "Beauty",
    "Clothing",
    "Accessories"
]

print("Unexpected categories:")
print(df[~df["category"].isin(expected_categories)]["category"].unique())


print("\n==========  ==========  ==========  ==========  ==========  ==========")


# Load the sales dataset
df2 = pd.read_csv("data/sales.csv")

# Random practices
print("\n========== SALES.CSV ==========")
# Display the first five products
print("\n--- FIRST FIVE PRODUCTS ---")
print(df2.head(5))

# Display the last five products
print("\n--- LAST FIVE PRODUCTS ---")
print(df2.tail(5))

# Display dataset shape/dimensions
print("\n--- DATASET SHAPE ---")
print(df2.shape)

# Display column names and data types
print("\n--- DATASET INFORMATION ---")
df2.info()

# Check missing values
print("\n--- MISSING VALUES ---")
print(df2.isnull().sum())

# Check column names
print("\n--- COLUMN VALIDATION ---")
expected_columns = ["date", "product_id", "units_sold"]

print("Column names:", list(df2.columns))
print("Correct columns:", list(df2.columns) == expected_columns)

# Check empty cells
print("\n--- EMPTY CELLS ---")
for column in df2.columns:
    empty_count = df2[column].astype("string").str.strip().eq("").sum()
    print(f"{column}: {empty_count}")


# Total sales records
print("\n--- SALES RECORDS ---")
print("Total sales records:", len(df2))

# Unique product IDs
print("\n--- PRODUCT ID VALIDATION ---")
print("Unique product IDs:", df2["product_id"].nunique())

# Compare product IDs with products.csv
product_ids = set(df["product_id"])
sales_product_ids = set(df2["product_id"])

print("All product IDs of sales.csv match with product IDs in products.csv:", sales_product_ids == product_ids)

print("Invalid product IDs:", sorted(sales_product_ids - product_ids))
print("Missing product IDs:", sorted(product_ids - sales_product_ids))

# Date validation
print("\n--- DATE VALIDATION ---")
df2["date"] = pd.to_datetime(df2["date"], errors="coerce")

print("Start date:", df2["date"].min())
print("End date:", df2["date"].max())
print("Unique dates:", df2["date"].nunique())

# Units sold validation
print("\n--- UNITS SOLD VALIDATION ---")
print("Minimum units sold:", df2["units_sold"].min())
print("Maximum units sold:", df2["units_sold"].max())
print("Total units sold:", df2["units_sold"].sum())

print("Negative sales values:", (df2["units_sold"] < 0).sum())
print("Non-integer sales values:", (df2["units_sold"] % 1 != 0).sum())
print("Zero-sales records:", (df2["units_sold"] == 0).sum())

# Records per product
print("\n--- PRODUCT SALES RECORDS ---")
records_per_product = df2.groupby("product_id").size()

print("Minimum records per product:", records_per_product.min())
print("Maximum records per product:", records_per_product.max())
print("Every product has 30 records:", (records_per_product == 30).all())

# Last 7 days sales activity
print("\n--- LAST 7 DAYS SALES ACTIVITY ---")
last_7_days = df2[df2["date"] >= pd.Timestamp("2026-12-23")]

recent_sales = last_7_days.groupby("product_id")["units_sold"].sum()

print("Total units sold:", last_7_days["units_sold"].sum())
print("Products with sales:", (recent_sales > 0).sum())
print("Products with zero sales:", (recent_sales == 0).sum())