import os
import re
from dotenv import load_dotenv
from google import genai
from google.genai import types

# Import file
from recommender import ProductRecommender, tokenize_and_stem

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

        # Product dataset from recommender
        self.df = self.Recommender.df

       

    # ============================== GET PRODUCTS METHOD ==============================
    # This method retrives the products from products.csv using search method inside recommender.py
    def get_products(self, question, category=None, color=None, top_k=8):
        # Search for products with the shopper's question
        search_result = self.Recommender.search(query=question, category=category, color=color, top_k=top_k)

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



    # ============================== GET PREVIOUS PRODUCTS METHOD ==============================
    # This method retrives the products used by the Chatbot/assistant in the previous/last response
    def get_previous_products(self, history):
        previous_product_ids = []

        # Go through the history, then the previous/latest response of the assistant
        for response in reversed(history):
            if response["role"] == "assistant":
                # Get product IDs from that response
                mentioned_product_ids = re.findall(r"\[(P\d+)\]", response["content"])

                if mentioned_product_ids:
                    previous_product_ids = mentioned_product_ids
                    break

        # Remove duplicate IDs but in the same order
        previous_product_ids = list(dict.fromkeys(previous_product_ids))

        # Retrieve the product details
        previous_products = self.df[ self.df["product_id"].isin(previous_product_ids) ]

        # Preserve the order of IDs from the assistant's reply
        previous_products_response = {
            product["product_id"]: product
            for product in previous_products.to_dict(orient="records")
        }
            
        return [previous_products_response[product_id]
                for product_id in previous_product_ids
                if product_id in previous_products_response
                ]


    # ============================== CHECK PRODUCTS ==============================
    # This method removes price, color, category and other stop words and check which remaining words are left.
    # An empty result means the question has no product in it, so it's either a follow-up or off-topic.
    def check_product(self, text):
        cleaned_text, _, _, _ = self.Recommender.query_filter(text)
                         # price phrase removed
        words = [
            word for word in re.findall(r"[a-z0-9]+", cleaned_text.lower())
            if word not in self.Recommender.color_words and word not in self.Recommender.category_words
            ]
        
        tokens = tokenize_and_stem(" ".join(words))
        return [ token for token in tokens
                if token in self.Recommender.vectorizer.vocabulary_]



    # ============================== EXTRACT PRODUCT IDs ==============================
    # This method is to extract product IDs from the AI response
    def extract_product_ids(self, response):
        # Extract product IDs from inside square brackets
        used_product_ids = re.findall( r"\[(P\d+)\]", response )

        # Get valid product IDs from the csv Dataframe
        valid_product_ids = set( self.df["product_id"].tolist() )

        # Keep only valid and unique product IDs
        product_ids = []

        for product_id in used_product_ids:
            if ( product_id in valid_product_ids and product_id not in product_ids ):
                product_ids.append(product_id)

        return product_ids


    # ============================== RESOLVE FOLLOW-UP ==============================
    # This method is for followup questions, for similar/same/another product queries, get intention of the query
    def resolve_followup(self, response, previous_products):
        result = {
            "query": response,
            "intent": "search",
            "category": None,
            "color": None,
            "product_id": None
        }

        # No previous product context available
        if not previous_products:
            return result

        # Collect distinct product names, colours and categories
        previous_names = sorted({ product["name"] for product in previous_products })

        previous_colors = sorted({ product["color"] for product in previous_products })

        previous_categories = sorted({ product["category"] for product in previous_products })

        # Identify follow-up keywords
        similar_pattern = ( r"\b(?:similar|related|alike|alternative|alternatives)\b" )

        same_color_pattern = ( r"\b(?:same|similar|matching)\s+colou?r\b" )

        same_category_pattern = ( r"\b(?:same|similar|related)\s+categor(?:y|ies)\b" )

        another_color_pattern = ( r"\b(?:another|different|other)\s+colou?r\b" )

        # Check follow-up intentions
        similar_match = re.search( similar_pattern, response.lower() )

        same_color_match = re.search( same_color_pattern, response.lower() )

        same_category_match = re.search( same_category_pattern, response.lower() )

        another_color_match = re.search( another_color_pattern, response.lower() )

        # Get explicit filters from the user's question
        _, query_price, query_category, query_color = ( self.Recommender.query_filter(response) )

        meaningful_words = self.check_product(response)

        # Handle similar-product questions
        if similar_match and len(previous_products) == 1:
            result["intent"] = "similar"
            result["product_id"] = previous_products[0]["product_id"]

            # Resolve additional filters
            if same_color_match and len(previous_colors) == 1:
                result["color"] = previous_colors[0]

            if same_category_match and len(previous_categories) == 1:
                result["category"] = previous_categories[0]

            return result

        # Handle another-colour questions
        if another_color_match and len(previous_names) == 1:
            result["intent"] = "another_color"
            result["query"] = previous_names[0]
            # result["product_id"] = last_product["product_id"]
            return result

        # Handle same-colour questions
        if same_color_match and len(previous_colors) == 1:
            result["color"] = previous_colors[0]
            # Remove only the color name word, keep other product words
            result["query"] = re.sub( same_color_pattern, "", result["query"], flags=re.IGNORECASE )

        # Handle same-category questions
        if same_category_match and len(previous_categories) == 1:
            result["category"] = previous_categories[0]
            # Remove only the category name word, keep other product words
            result["query"] = re.sub( same_category_pattern, "", result["query"], flags=re.IGNORECASE )


        # Handle colour-only follow-up questions
        other_reference_pattern = ( r"\b(?:else|other|another|different)\b" )
        has_other_reference = re.search( other_reference_pattern, response, flags=re.IGNORECASE )

        if ( query_color is not None and not meaningful_words and not same_color_match and not has_other_reference and len(previous_names) == 1):
            result["query"] = previous_names[0]
            result["color"] = query_color

        # Handle questions referring only to previous products
        if ( result["color"] is None and result["category"] is None and query_price is None and query_category is None and query_color is None and not meaningful_words and not has_other_reference ):
            result["intent"] = "reference"

        return result

    # ============================== SYSTEM PROMPT METHOD ==============================
    # This method returns a default/basic prompt for the AI so that it can follow the instructions/rules
    def system_prompt(self):
        return """
        You are a eCommerce store assistant.

        Follow these rules:

        1. Answer only from the PRODUCTS list.
        2. If the requested information is not available, clearly say so. 
        3. Always mention the price and stock availability when relevant.
        4. If a product has stock quantity 0, inform the customer that it is out of stock.
        5. Do not invent product names, prices, colors or stock quantities.
        6. Whenever you mention a product, include its Product ID in square brackets. Example: Pulse Wireless Earbuds [P115].
        7. Earlier messages/chat history only tell you which product the customer is referring to.
        8. Mention only products that answer the customer's question.
        9. Never say "based on the provided information" or "our previous conversation".
        10. If multiple products could match a reference, ask the customer to clarify.
        11. If the PRODUCTS list starts with a NOTE, follow it. Never say a product is available in a color the NOTE says is unavailable.
        12. Keep your answers clear and concise.
        """


    # ============================== AI RESPONSE METHOD ==============================
    # This method sends the full propmt and questions with retrived products details. And also receives the answer from Gemini
    def generate_response(self, question, product_informations, history):
        # Store previous chat content
        previous_response_content = ""

        for previous_response in history:
            previous_response_content += (
                f"{previous_response['role']}: {previous_response['content']}\n"
            )
        
        # Prepare the complete prompt
        prompt = f"""
        Customer Question:
        {question}

        Available Product Information:
        {product_informations}

        Previous Conversation:
        {previous_response_content}
        """

        # Interact with Gemini
        # Using try for successful interaction
        try:
            # Send the prompt to Gemini
            response = self.client.models.generate_content(
                model="gemini-3.5-flash-lite",
                contents=prompt,
                config=types.GenerateContentConfig(
                    system_instruction=self.system_prompt(),
                    temperature=0.2
                )
            )

            return response.text
        
        # For unsuccessful interaction
        except Exception as error:
            # Check whether the error is a rate-limit error
            status_code = getattr(error, "status_code", None)

            if status_code == 429:
                return "The assistant is busy, try again in a minute."

            # Raise other unexpected errors
            raise


    # ============================== CHATBOT METHOD ==============================
    # This method handles the first as well as the followup response of the AI assistant
    def chatbot(self, question, history=None):
        # Keep only the last 6 responses
        history = (history or [])[-6:]

        # Retrieve previously mentioned products
        previous_products = self.get_previous_products(history)

        # Resolve follow-up questions
        followup_response = self.resolve_followup(question, previous_products)

        note = ""

        # Retrieve new products based on intent
        if followup_response["intent"] == "similar":
            # If intent is "similar", call the similar method from Recommender
            similar_result = self.Recommender.similar(
                product_id=followup_response["product_id"],
                query=followup_response["query"],
                category=followup_response["category"],
                color=followup_response["color"]
            )

            new_products = similar_result["results"]

        elif followup_response["intent"] == "reference":
            # Use previously mentioned products without searching again
            new_products = previous_products

        else:
            search_question = followup_response["query"]
            # For any other intent, call search method from Recommender through get_products method
            new_products = self.get_products(
                question=search_question,
                category=followup_response["category"],
                color=followup_response["color"]
            )

            # If no product is returned, check whether a colour filter was applied
            if not new_products:
                _, _, _, search_color = self.Recommender.query_filter(search_question)
                color_used = followup_response["color"] or search_color

                if color_used:
                    # Search again but without color filter
                    cleaned_question = re.sub(
                        r"\b(" + "|".join(map(re.escape, self.Recommender.color_words)) + r")\b", "",
                        search_question, flags=re.IGNORECASE
                        )

                    new_products = self.get_products(
                        question=cleaned_question,
                        category=followup_response["category"],
                        color=None
                    )

                    note = (
                        f"NOTE: no product matches all of the customer's conditions. "
                        f"No product is available in the color '{color_used}'. "
                        f"The products below are the closest matches WITHOUT that color. "
                        f"Tell the customer clearly that the requested color is not available, "
                        f"then mention which colors we do have.\n"
                    )

        # Prepare product information
        product_information = note + self.prepare_products(new_products)

        # Generate AI response
        answer = self.generate_response(question, product_information, history)

        # Extract newly used valid product IDs
        product_ids = self.extract_product_ids(answer)

        # Return chatbot response (first and also followup responses)
        return {
            "response": answer,
            "product_ids": product_ids
        }
        


if __name__ == "__main__":
    assistant = StoreAssistant()

    print("Store Assistant initialized successfully!")
    print("Number of Products loaded:", len(assistant.Recommender.df))

    # # question = "Do you have wireless earbuds?"
    # # question = "Which shoes are under 2,000 taka?"
    # question = "Do you have black leather shoe?"

    # products = assistant.get_products(question)

    # print("\nRetrieved Products:\n", products)
    # # print(products)

    # informations = assistant.prepare_products(products)

    # print("\nProduct Informations for Gemini:\n", informations)
    # # print(informations)

    # instruct_prompt = assistant.system_prompt()
    # print("\nSystem Prompt:\n", instruct_prompt)
    # # print(instruct_prompt)

    # answer = assistant.ai_response(question, informations, products)

    # print("\nCustomer Question:")
    # print(question)

    # print("\nGemini Response:")
    # print(answer["response"])

    # print("\nProduct IDs used:")
    # print(answer["product_ids"])


    print("============================== BSS eCommerce SMART STORE ASSISTANT ==============================")

    print("Ask AI Assitant anything about the products...")
    print("Type 'exit' to end the conversation.\n")

    history = []
    while True:
        # Get customer's question input
        question = input("You: ")

        # Exit the conversation if input is exit
        if question.lower().strip() == "exit":
            print("\nEnding the chat with AI Assistant...")
            break

        # Get relevant products
        # products = assistant.get_products(question)

        # Prepare product information
        # informations = assistant.prepare_products(products)

        # Generate AI response
        # answer = assistant.ai_response(
        #     question,
        #     informations,
        #     products
        # )
        answer = assistant.chatbot(question=question, history=history)

        # Display AI response
        print("\nAI Assistant:", answer["response"])

        # Display product IDs used
        print("Products Used:", answer["product_ids"])
        # print()

        # Update response history
        history.append({"role": "user", "content": question})
        history.append({"role": "assistant", "content": answer["response"]})

        # Keep only the last 6 messages
        history = history[-6:]