# Stock and Billing App

A web app for small shops: scan product barcodes to fill a cart, confirm the bill, update stock, print a receipt, handle returns, and see sales and profit.

## Screenshots

![Overview](screenshots/overview.png)

![Receipt](screenshots/receipt.png)

![Barcode stickers](screenshots/stickers.png)

## Features

- Add products with selling price, cost price and stock
- Automatic product codes, with a printable barcode sticker for each product
- Scan (or type) a code to add items to a cart, with a quantity box
- Stock check: you can't add more than what is in stock
- Stock is reduced only when the bill is confirmed, so a cancelled cart changes nothing
- Printable receipt with bill number and date
- Returns against a bill, with limits so you can't return more than was bought
- Sales history with total sales and profit (returns are subtracted)
- Low-stock products highlighted in red
- Data saved in the browser, so it survives a refresh

## How the billing works

1. Scanning a code adds one product line to the cart (or increases its quantity).
2. Confirming the bill saves the sale with the price and cost at that time, then reduces the stock.
3. A return finds the bill, checks the quantity still returnable, and puts the stock back.

## Built with

HTML, CSS and JavaScript (no frameworks). Barcodes are drawn with the JsBarcode library. Data is stored with `localStorage`.

## Run it

Open `index.html` in a browser, or use the Live Server extension in VS Code. An internet connection is needed for the barcode library.

## What I learned

- Structuring a small app with data, logic and display kept separate
- Working with arrays and objects, and array methods like `find`, `filter`, `map` and `reduce`
- Updating the page with the DOM and events
- Keeping stock correct across scanning, billing and returns

## Planned

- A backend server and database, so data is shared across devices
- Login for the owner and cashiers
- Expense tracking and a dashboard
- Android app