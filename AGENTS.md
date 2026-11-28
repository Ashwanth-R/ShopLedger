# Repository Guidelines

## Project Structure & Module Organization

ShopLedger is a CommonJS Node.js and Express app for point-of-sale checkout, Khata credit, and GST invoicing. `server.js` serves `public/`, mounts the Express routers from `routes/` under `/api`, and serves printable invoice HTML. Keep HTTP handling in routers and business logic in `lib/`. Browser JavaScript lives in `public/js/app.js`, with markup and styles in `public/index.html` and `public/css/style.css`. Shop settings and pricing rules live in `config.js`. The app persists orders, inventory, and customer balances in `data/db.json`.

## Development Commands

- `npm install` installs the Express and body-parser dependencies.
- `npm start` runs `node server.js`. Open `http://localhost:3000`, or set `PORT` to use another port.
- `npm test` runs a placeholder that exits with an error. The repository has no build step or automated test suite.

## Coding Style & Naming

Follow the surrounding JavaScript style. Use two-space indentation, single quotes, semicolons, and camelCase identifiers such as `computeTotals`. Use CommonJS imports and exports on the server. The browser code uses plain JavaScript. Keep module names lowercase and descriptive, such as `lib/pricing.js`. The repository has no configured linter or formatter.

## Testing & Data Handling

Use disposable data for manual checks because order and settlement requests rewrite `data/db.json`. Avoid committing state changes from local testing. For checkout changes, compare the cart preview, saved order, and printable invoice. Check mixed GST slabs, coupon minimums and caps, and the reconciliation report. For inventory or Khata changes, verify the affected stock and balances after placement, cancellation, or settlement. There are no established test filenames or coverage thresholds.

## Commits & Pull Requests

Recent commits use short, lowercase, descriptive subjects, such as `invoice page for accountant`. Keep each commit focused. In a pull request, summarize the change, link the relevant issue if available, and list the manual checks you ran. Include screenshots for visible POS or invoice changes and call out any changes to persisted data or financial calculations.
