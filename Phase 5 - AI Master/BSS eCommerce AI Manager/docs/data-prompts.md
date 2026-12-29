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




### Prompt 2: Generate sales.csv

Generate fictional daily sales data for the 50 products in the existing `products.csv` as CSV with columns: `date, product_id, units_sold`.

Requirements:

- Generate sales records for exactly 30 consecutive days, from 2026-11-30 to 2026-12-29.
- Use all 50 product IDs from P101 to P150, matching the existing `products.csv`.
- Include one record per product per day, resulting in exactly 1,500 data rows.
- Use realistic and varied sales patterns, including high, moderate, low, occasional, and zero sales.
- Set `units_sold` as a non-negative integer, using 0 when a product makes no sales.
- Ensure the last 7 days contain varied sales activity to support the Stock-Out Alert feature.
- Allow products currently out of stock to have historical sales.
- Ensure all fields are populated, with no duplicate date-product combinations or invalid product IDs.

Output only the CSV content, including the header row, without commentary or Markdown formatting.


## **Dataset Validation - sales.csv**

**File:** `data/sales.csv`

**Description:** Contains 1,500 fictional daily sales records for 50 products over 30 consecutive days.

### **Dataset Summary**

| Property                           | Result                   |
| ---------------------------------- | ------------------------ |
| Total sales records                | 1,500                    |
| Unique product IDs                 | 50                       |
| Date range                         | 2026-11-30 to 2026-12-29 |
| Unique dates                       | 30                       |
| Records per product                | 30                       |
| Units sold range                   | 0–9                      |
| Total units sold                   | 1,775                    |
| Zero-sales records                 | 894                      |
| Empty cells                        | 0                        |
| Last 7 days sales                  | 408 units                |
| Products with sales in last 7 days | 40                       |

### **Validation Checks**

- All required columns are present.
- All 50 product IDs match those in `products.csv`.
- No invalid or missing product IDs were found.
- Every product has 30 sales records.
- No missing, empty, negative, or non-integer sales values were found.
- Sales records cover the required 30-day period.
- The last 7 days contain sales activity across 40 products.

**Status:** Dataset generated and validated successfully.