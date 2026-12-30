import pandas as pd
import re
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from pathlib import Path
from nltk.stem import SnowballStemmer

# Reduces words to their base form by removing suffixes and prefixes
stemmer = SnowballStemmer("english")
def tokenize_and_stem(text):
    words = re.findall(r"\b[a-zA-Z]+\b", text.lower())
    stemmed_words = [ stemmer.stem(word) for word in words ]
    return stemmed_words

# ============================== ProductRecommender Class ==============================
class ProductRecommender:
    def __init__(self):
        # Use Path(__file__) so it works from any folder
        root_dir = Path(__file__).parent.parent;
        # Load product dataset
        self.df = pd.read_csv(root_dir / "data" / "products.csv")

        # Combine product text fields
        combined_columns = ["name", "category", "color", "tags", "description"]
        
        self.df["product_text"] = self.df[combined_columns].fillna("").agg(" ".join, axis=1)

        # Initialize TF-IDF vectorizer
        # self.vectorizer = TfidfVectorizer()

        # Initialize TF-IDF vectorizer with Stemmer
        self.vectorizer = TfidfVectorizer( tokenizer=tokenize_and_stem, token_pattern=None)

        # Generate TF-IDF vectors
        self.tfidf_matrix = self.vectorizer.fit_transform(self.df["product_text"])

        # Calculate similarity between all products
        self.similarity_matrix = cosine_similarity(self.tfidf_matrix)


    # ============================== QUERY FILTER METHOD ==============================
    def query_filter(self, query):
        max_price = None
        category = None

        # Find maximum price in the query
        price_pattern = r"(?:under|below|less than)\s*(?:bdt|tk)?\s*((?:\d{1,3}(?:,\d{3})+)|\d+)"
        price_match = re.search(price_pattern, query.lower())

        # If query has max price condition
        if price_match:
            max_price = int(price_match.group(1).replace(",", ""))

            # Remove the price condition from the search query
            query = re.sub(price_pattern, "", query.lower()).strip()

        # Find category name/keywords in the query
        category_keywords = {
            "Footwear": ["shoe", "shoes", "sneaker", "sneakers", "sandal", "sandals", "slipper", "slippers"],
            "Electronics": ["earbuds", "headphones", "mouse", "keyboard", "laptop", "phone"],
            "Clothing": ["shirt", "shirts", "t-shirt", "jeans", "jacket", "dress"],
            "Home": ["coffee maker", "furniture", "appliance"],
            "Accessories": ["bag", "bags", "watch", "wallet"],
            "Sports": ["football", "basketball", "racket"]
        }

        # Go through every keyword of each category until one category is decided
        for category_name, keywords in category_keywords.items():
            for keyword in keywords:
                keyword_pattern = r"\b" + re.escape(keyword) + r"\b"
                keyword_match = re.search(keyword_pattern, query.lower())

                # If keyword in query matches any category keywords
                if keyword_match:
                    category = category_name
                    # Remove the price condition from the search query
                    # query = re.sub(keyword_pattern, "", query).strip()
                    break

            if category:
                break

        return query, max_price, category

    
    # ============================== SEARCH METHOD ==============================
    def search(self, query, max_price=None, category=None, top_k=5):
        # Extract price condition from query
        query, query_price, query_category = self.query_filter(query)

        # Use extracted price from query if max_price is not provided
        if max_price is None:
            max_price = query_price

        # Use extracted category from query if category is not provided
        if category is None:
            category = query_category
        
        # Convert search query into a TF-IDF vector
        query_vector = self.vectorizer.transform([query])

        # Calculate similarity between query and all products
        scores = cosine_similarity(query_vector, self.tfidf_matrix).flatten()

        # Check whether any product matches the query
        if scores.max() == 0:
            return {
                "message": "No matching products found.",
                "results": []
            }

        # Create a copy of the product DataFrame
        results = self.df.copy()

        # Add similarity scores row to the new df
        results["similarity_score"] = scores.round(4)

        # Keep products with similarity score greater than 0
        results = results[results["similarity_score"] > 0]

        # Apply maximum price filter if passed
        if max_price is not None:
            results = results[ results["price"] <= max_price ]

        # Apply category filter if passed
        if category is not None:
            results = results[ results["category"].str.lower() == category.lower() ]

        # Sort by similarity score (highest first)
        results = results.sort_values(by="similarity_score", ascending=False)

        # Select top K products
        results = results.head(top_k)

        # Cases where filters return no products
        if results.empty:
            return {
                "message": "No products found matching the selected filters.",
                "results": []
            }

        return {
            "message": "Products found successfully.",
            "results": results[
                        ["product_id", "name", "category", "color", "price", "stock_qty", "similarity_score"]
                    ].to_dict(orient="records")   # for json type
        }


    # ============================== SIMILAR METHOD ==============================
    def similar(self, product_id, max_price=None, category=None, top_k=5):
        product_id = product_id.strip().upper()

        # Check whether the product ID exists
        if product_id not in self.df["product_id"].values:
            return {
                "message": f"Product ID {product_id} not found.",
                "results": []
            }

        # Find the index of the selected product
        product_index = self.df.index[self.df["product_id"] == product_id][0]

        # Get similarity scores for the selected product
        scores = self.similarity_matrix[product_index]

        # Create a copy of the product DataFrame
        results = self.df.copy()

        # Add similarity scores row to the new df
        results["similarity_score"] = scores.round(4)

        # Keep products with similarity score greater than 0
        results = results[results["similarity_score"] > 0]

        # Exclude the selected product itself
        results = results[results["product_id"] != product_id]

        # Apply maximum price filter if passed
        if max_price is not None:
            results = results[ results["price"] <= max_price ]

        # Apply category filter if passed
        if category is not None:
            results = results[ results["category"].str.lower() == category.lower() ]

        # Sort by similarity score (highest first)
        results = results.sort_values(by="similarity_score", ascending=False)

        # Select top K products
        results = results.head(top_k)

        # Handle cases where no products match the filters
        if results.empty:
            return {
                "message": "No similar products found.",
                "results": []
            }

        return {
            "message": "You may also like.",
            "results": results[
                        ["product_id", "name", "category", "color", "price", "stock_qty", "similarity_score"]
                    ].to_dict(orient="records")   # for json type
        }


# ============================== TESTING ==============================
if __name__ == "__main__":
    recommender = ProductRecommender()

    # Test product search
    # search_results = recommender.search("black leather shoes")
    # search_results = recommender.search("black leather shoe under 2000")
    # search_results = recommender.search("black leather shoes", 6000, "footwear")
    # search_results = recommender.search("lavender flower vase")
    # search_results = recommender.search("glass flower vase", top_k=10)
    # print("\nSearch Results:")
    # print(search_results)

    # Test product search with query filter
    query = "shoe under 2000"
    
    search_results = recommender.search(query=query)
    print("\nSearch Results:")
    print(search_results)

    # Test similar products
    similar_results = recommender.similar("P101")
    # similar_results = recommender.similar("P191")
    # similar_results = recommender.similar("P110", 8000, None, 10)
    print("\nSimilar Products:")
    print(similar_results)


# Some Practices before implementing recommender
"""
data = {"x": [20, 40, 60], "y": [200, 400, 600], "z": [20, 20, 20]}
data_df = pd.DataFrame(data)
data_cols = ["x", "z"]
print("Aggregate on practice data, with axis=0: ", data_df.agg(sum))   # axis=0, performs on row
print("Aggregate on practice data, with axis=1: ", data_df.agg(sum, axis=1))   # axis=1, performs on column
print("Aggregate on practice data, with axis=1, for particular rows: ", data_df[data_cols].agg(sum, axis=1))   # axis=1, performs on column

data_df["combined_data"] = data_df[data_cols].fillna("").astype(str).agg(" ".join, axis=1)
print(data_df)

# Initialize TF-IDF vectorizer
vectorizer = TfidfVectorizer()
# Convert product text into TF-IDF vectors
tfidf_matrix = vectorizer.fit_transform(data_df["combined_data"])

# Display matrix dimensions
print("TF-IDF matrix shape:", tfidf_matrix.shape)   # output: 3x3 means 3 rows/data and 3 unique features/terms
print("TF-IDF matrix:", tfidf_matrix)
print("TF-IDF feature names:", vectorizer.get_feature_names_out(data_df["combined_data"]))

# Calculate similarity between all products
similarity_matrix = cosine_similarity(tfidf_matrix)

print("Similarity matrix shape:", similarity_matrix.shape)   # output: 3x3 means 3 rows/data and 3 rows/data

# Compare the first product with all products
print("Similarity scores:", similarity_matrix)
"""

"""
# Load product dataset
df = pd.read_csv("data/products.csv")

# Display the first five products
#print(df.head())

# Combine name, category, color, tags and description into one text field per product
# Combine product text fields as instructed in the doc
combined_columns = ["name", "category", "color", "tags", "description"]

df["product_text"] = df[combined_columns].fillna("").agg(" ".join, axis=1)

# Display product id with combined product text
#print(df[["product_id", "product_text"]].head())

# Initialize TF-IDF vectorizer
vectorizer = TfidfVectorizer()

# Convert product text into TF-IDF vectors   (fit_transform: on train data, learns parameters)
tfidf_matrix = vectorizer.fit_transform(df["product_text"])

# Display matrix dimensions
print("TF-IDF matrix shape:", tfidf_matrix.shape)

# Calculate similarity between all products
similarity_matrix = cosine_similarity(tfidf_matrix)

print("Similarity matrix shape:", similarity_matrix.shape)

# Compare the first product with all products
#print("Similarity scores:", similarity_matrix[0])

# Get similarity scores for P101
scores = similarity_matrix[0]

# Get indices of products sorted by similarity (highest first)
sorted_indices = scores.argsort()[::-1]

# Exclude P101 and select the next 5 products
top_indices = [i for i in sorted_indices if i != 0][:5]

# Display recommended products
print("\nTop 5 similar products for P101:")

for i in top_indices:
    print(df.iloc[i]["product_id"], df.iloc[i]["name"], scores[i])
"""