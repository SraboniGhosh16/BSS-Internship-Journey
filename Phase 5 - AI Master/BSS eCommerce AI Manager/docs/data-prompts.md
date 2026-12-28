### Prompt 1: Generate products.csv

Generate 50 realistic fictional products for an online store as CSV with columns: `product_id, name, category, price, stock_qty, color, tags, description`.

Requirements:
- Use unique product IDs from P101 to P150.
- Include exactly 6 categories: Footwear, Electronics, Home, Beauty, Clothing, and Accessories.
- Set prices in BDT between 300 and 60,000.
- Include exactly 8 out-of-stock products (`stock_qty = 0`) and 8 low-stock products (`stock_qty = 1–5`).
- Include related products with variations in color and price to support product search and recommendations.
- Write a realistic, informative one-sentence description for each product.
- Ensure all fields are populated and prices and stock quantities are valid numbers.

Output only the CSV content, including the header row, without commentary or Markdown formatting.


## Dataset Validation - products.csv

**File:** `data/products.csv`

**Description:** Contains 50 fictional products for an online store across six categories.

### Dataset Summary

| Property | Result |
|---|---:|
| Total products | 50 |
| Unique product IDs | 50 |
| Categories | 6 |
| Out-of-stock products | 8 |
| Low-stock products (1–5) | 8 |
| Empty cells | 0 |
| Price range | BDT 490–38,900 |

### Validation Checks

- Product IDs are unique and follow the P101–P150 format.
- All six specified categories are present.
- Prices are within the required BDT 300–60,000 range.
- Stock quantities are non-negative.
- No required fields are empty.
- No unexpected categories were found.

**Status:** Dataset generated and validated successfully.