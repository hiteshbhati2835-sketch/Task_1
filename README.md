# Responsive Product Catalog — Task 01

## Project summary
A responsive catalog page that reads the supplied synthetic `practice-data.csv`, validates its records, and renders product cards in a responsive grid. It includes search, category filtering, sorting, stock status, and an empty-results state.

## Requirements covered
- Product cards and responsive grid generated from input records.
- Uses the supplied fields without renaming them: `product_id`, `name`, `category`, `price`, `stock`.
- Includes normal, empty-input, and constraint-violation validation scenarios.
- Preserves the original input file and includes the mock JSON input.
- Includes this README and a validation record.

## Tools
- HTML5 for page structure.
- CSS3 media queries and CSS Grid for responsive layout.
- Vanilla JavaScript ES modules for CSV parsing, validation, filtering, sorting, and rendering.
- Any modern browser and a local HTTP server.

No framework, database, API key, account, or production service is required.

## Files
- `index.html` — page structure.
- `styles.css` — visual design and responsive breakpoints.
- `app.js` — loads the CSV, renders cards, and wires controls.
- `catalog-core.js` — CSV parser and data validation functions.
- `practice-data.csv` — original supplied practice dataset (24 records).
- `data-dictionary.csv` — supplied field definitions and units.
- `mock-input.json` — supplied synthetic JSON sample.
- `validation-template-original.csv` — untouched supplied template.
- `validation-results.csv` — validation record to complete with your own browser evidence.

## Setup
1. Extract the ZIP.
2. Open the project folder in VS Code.
3. Start a local server from this folder. For example, with Python installed, run:
   `python3 -m http.server 5500`
4. Open `http://localhost:5500` in a browser.
5. Confirm that 24 product cards load.
6. Try the search box, category selector, and sort selector.
7. Test at desktop width and mobile width (or use browser responsive mode).

Do not open `index.html` by double-clicking it: browsers commonly block `fetch()` from local files. Use the local server.

## Input fields and assumptions
| Field | Meaning / unit | Handling |
|---|---|---|
| `product_id` | Synthetic identifier; preserve as text | Displayed as supplied |
| `name` | Fictional product name | Displayed as supplied |
| `category` | Fictional category | Used for category filter |
| `price` | Fictional price value | Parsed as a number and displayed with INR currency formatting |
| `stock` | Stock quantity | Must be a non-negative whole number |

Assumptions:
- The supplied practice dataset is synthetic, as stated in the task material.
- `price` is formatted as INR for display because the assignment is supplied in an Indian context; the source data dictionary does not explicitly state a currency. This is a presentation assumption, not a change to the source values.
- Every CSV row is treated as a separate product record. The sample repeats `product_id` values with different names/categories/prices/stocks, so the app does not deduplicate by ID.
- Zero stock is valid and is shown as “Out of stock”.
- The source sample has no missing values. The app reports missing required fields instead of silently substituting values.
- Empty input is a valid empty catalog state; malformed records and invalid numeric constraints are rejected with an error message.

## Validation rules
- All five required fields must be present and non-empty.
- `price` must be numeric and greater than or equal to zero.
- `stock` must be a non-negative integer.
- Duplicate product IDs are retained because the provided sample itself repeats IDs.

## Validation workflow
Use `validation-results.csv`. Run each scenario in the browser and record the actual result. Capture screenshots as evidence in an `evidence/` folder. Do not mark a case PASS until you have observed it.

### T01 — Normal input
Expected: all 24 input records render as cards; the count says 24 of 24.
How to test: run the project with the supplied `practice-data.csv`.
Evidence: screenshot of the desktop catalog showing product cards and the count.

### T02 — Empty input
Expected: zero cards and a clear empty catalog state, without a JavaScript crash.
How to test: temporarily replace the contents of `practice-data.csv` with only its header row:
`product_id,name,category,price,stock`
Reload the page. Restore the original CSV after the test.
Evidence: screenshot of the empty state.

### T03 — Constraint violation
Expected: invalid price or stock data is rejected and a clear load error appears; invalid values are not rendered as products.
How to test: temporarily change one row's `stock` to `-2` (or set `price` to `-10`) and reload. Restore the original CSV after the test.
Evidence: screenshot of the validation error.

## Limitations
- Product images are represented by category-themed abstract symbols because the supplied data contains no image URLs or image files.
- This is a frontend practice catalog, not a checkout or inventory-management system.
- Data is loaded from a local CSV; there is no backend or persistent database.
- INR formatting is an explicitly documented display assumption; the source dictionary only says “fictional practice value” for price.

## Original-to-output workflow
1. Preserve the original supplied CSV and dictionary.
2. Parse the CSV header and records.
3. Validate required fields and numeric constraints.
4. Convert price and stock strings to numbers for display and sorting.
5. Render one card per input row.
6. Apply search, category filter, and sorting in the browser.
7. Verify normal, empty, and invalid-input cases; save screenshots and complete the validation CSV.

## Submission checklist
- [ ] Website opens through a local server.
- [ ] 24 product records render from the supplied CSV.
- [ ] Search, category filter, and sorting work.
- [ ] Desktop, tablet, and mobile layouts checked.
- [ ] T01, T02, and T03 actually run.
- [ ] Observed results and screenshot evidence entered in `validation-results.csv`.
- [ ] Screenshots saved under `evidence/`.
- [ ] No credentials, personal data, or confidential records included.
