import pandas as pd

# Load the products dataset
df = pd.read_csv("data/products.csv")

# Random practices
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

# Cross check the csv file with the requirements from the Phase 5 instructions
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