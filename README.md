# Daraz.pk UI Automation (Playwright + Page Object Model)

## What is tested
1. Homepage loads
2. Search for "electronics"
3. Brand filter (first brand listed)
4. Price filter, 500 to 5000 PKR
5. Product count is greater than zero
6. Product details page opens
7. Free Shipping / Free Delivery indicator (asserted when present, otherwise noted in the report)

## Structure
    pages/   page objects (locators and actions)
    tests/   test specs (steps and assertions)
    utils/   reusable helpers
    playwright.config.js

## Setup
Requires Node.js 20 or newer.

    npm install
    npx playwright install chromium

## Run
    npm test              # headless
    npm run test:headed   # watch the browser
    npm run test:debug    # step through
    npm run report        # open the HTML report

Daraz is a live site, so its layout and products change. If a locator fails, update it in `pages/`.
