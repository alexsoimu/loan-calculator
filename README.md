# Loan Offer Calculator

An interactive front-end loan calculator built with vanilla HTML, CSS, and JavaScript. Users can dynamically adjust the requested loan amount and repayment period using range sliders to see real-time updates to the applicable interest rate and total repayment amount.

## Features

- **Interactive Range Sliders:** Smoothly select a loan amount between `$100` and `$5,000` (in `$100` increments) and a repayment period from `1` to `24` months.
- **Dynamic Interest Rate Tiering:**
  - Base interest rate starts at **10%** (1–6 months)
  - Drops by **0.5%** to **9.5%** for periods over 6 months (7–12 months)
  - Drops by **1%** to **9%** for periods over 12 months (13–23 months)
  - Drops by **1.5%** to **8.5%** for a 2-year term (24 months)
- **Real-Time Calculation:** Instantly calculates and displays the total repayment amount formatted to two decimal places alongside the active interest rate.
- **Custom Range Styling:** Cross-browser custom slider tracks and thumbs styled with CSS.

## Technologies Used

- **HTML5** – Semantic structure and accessible range inputs
- **CSS3** – Flexbox layout and custom `input[type="range"]` styling
- **JavaScript (ES6+)** – DOM manipulation, event listeners, and dynamic rate calculation

## Getting Started

1. Clone or download this repository.
2. Open `index.html` directly in your web browser (or launch it via a local development server such as VS Code Live Server).
