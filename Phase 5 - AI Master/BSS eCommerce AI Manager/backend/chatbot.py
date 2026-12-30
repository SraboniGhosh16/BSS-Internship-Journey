import os
from dotenv import load_dotenv
from google import genai
# Import file
from recommender import ProductRecommender

# ============================== StoreAssistant Class ==============================
class StoreAssistant:
    def __init__(self):
        # Load environment variables
        load_dotenv()

        # Get Gemini API key
        api_key = os.getenv("GEMINI_API_KEY")
        if not api_key:
            raise ValueError("GEMINI_API_KEY not found in .env")

        # Initialize Gemini client
        self.client = genai.Client(api_key=api_key)

        # Initialize product recommender as imported
        self.Recommender = ProductRecommender()

        # Store conversation history
        self.chat_history = []

    # ============================== GET PRODUCTS METHOD ==============================
    # This method retrives the products from products.csv using search method inside recommender.py
    def get_products(self, question, top_k=5):
        # Search for products with the shopper's question
        search_result = self.Recommender.search(query=question, top_k=top_k)

        # print(search_result)
        
        # Extract the matching product records only, not the message
        products = search_result["results"]
            
        return products


    # ============================== PREPARE PRODUCTS METHOD ==============================
    # This method formats the retrived products informations as readable texts
    def prepare_products(self, products):
        # Check if got any products
        if not products:
            return "No matching products were found."

        # To store formatted products informations
        products_infos = []

        # Process each product
        for product in products:
            product_info = (
                f"Product ID: {product['product_id']}, "
                f"Name: {product['name']}, "
                f"Category: {product['category']}, "
                f"Price: BDT {product['price']}, "
                f"Stock: {product['stock_qty']}, "
                f"Color: {product['color']}"
            )

            products_infos.append(product_info)

        # Return all product information into one text block
        return "\n".join(products_infos)


    # ============================== SYSTEM PROMPT METHOD ==============================
    # This method sends a default/basic prompt to the AI so that it can follow the instructions/rules
    def system_prompt(self):
        return """
        You are a eCommerce store assistant.

        Follow these rules:

        1. Answer customer questions using only the product information provided.
        2. If the requested information is not available, clearly say so. 
        3. Always mention the price and stock availability when relevant.
        4. If a product has stock quantity 0, inform the customer that it is out of stock.
        5. Do not invent product names, prices, colors or stock quantities.
        6. Keep your answers clear and concise.
        """


    # ============================== AI RESPONSE METHOD ==============================
    # This method sends a default/basic prompt to the AI so that it can follow the instructions/rules
    def ai_response(self, question, product_informations, products):
        # Get system instructions
        instructions_prompt = self.system_prompt()

        # Prepare the complete prompt
        prompt = f"""
        {instructions_prompt}

        Customer Question:
        {question}

        Available Product Information:
        {product_informations}

        Provide a helpful answer based only on the available product information following the rules.
        """

        # Get product IDs used in the product informations
        product_ids = [
            product["product_id"] for product in products
        ]

        # Interact with Gemini
        # Using try for successful interaction
        try:
            # Send the prompt to Gemini
            response = self.client.models.generate_content(
                model="gemini-3.5-flash-lite",
                contents=prompt,
                config={
                        "temperature": 0.2
                        }
                )
            # Return when successful
            return {
                    "response": response.text,
                    "product_ids": product_ids
                }
        
        # For unsuccessful interaction
        except Exception as error:
            # Check whether the error is a rate-limit error
            status_code = getattr(error, "status_code", None)

            if status_code == 429:
                return {
                    "response": "The assistant is busy, try again in a minute.",
                    "product_ids": product_ids
                }

            # Raise other unexpected errors
            raise

        


if __name__ == "__main__":
    assistant = StoreAssistant()

    print("Store Assistant initialized successfully!")
    print("Number of Products loaded:", len(assistant.Recommender.df))

    question = "Do you have wireless earbuds?"
    # question = "Which shoes are under 2,000 taka?"

    products = assistant.get_products(question)

    print("\nRetrieved Products:", products)
    # print(products)

    informations = assistant.prepare_products(products)

    print("\nProduct Informations for Gemini:", informations)
    # print(informations)

    instruct_prompt = assistant.system_prompt()
    print("\nSystem Prompt:", instruct_prompt)
    # print(instruct_prompt)

    answer = assistant.ai_response(question, informations, products)

    print("\nCustomer Question:")
    print(question)

    print("\nGemini Response:")
    print(answer["response"])

    print("\nProduct IDs used:")
    print(answer["product_ids"])