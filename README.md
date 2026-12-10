# Amazon.in Frontend Clone

An unofficial storefront demo inspired by Amazon India, built with plain HTML, CSS, and JavaScript. It has no backend, build step, or external dependencies.

## Run locally

From the project folder, serve the files with Python:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open **http://127.0.0.1:8000** in your browser. Serving the project over HTTP lets the cart and demo profile persist across pages.

## What you can try

- Browse the responsive home page, departments, and deal carousels.
- Search the fictional catalogue and filter by category, price, rating, or offer.
- Open a product, choose a quantity, and add it to your cart.
- Change quantities, remove items, and place a mock order to see it in **Your Orders**.
- Try an optional demo profile with just a display name.

Cart contents, demo orders, and the display name are stored in your browser's `localStorage`. No credentials or payments are collected, and no orders are sent. The products and reviews are fictional. This project is not affiliated with Amazon.
