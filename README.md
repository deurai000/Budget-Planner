# Budget Planner

A browser-based dashboard for answering two monthly budgeting questions. Where did my money go, and how much can I still spend?

Built with HTML, CSS, and vanilla JavaScript. The interface supports English and Korean, with light and dark themes.

![English dashboard showing income, expenses, bills, savings, debt and available funds in Korean won](docs/dashboard.png)

## Plan a month

- Record income, expenses, bills, savings, and debt. Mark recurring entries to carry them forward.
- Set category targets and track progress toward individual savings goals.
- Log debt payments and review the outstanding balance. Available funds subtract payments made during the selected period, so an unpaid balance does not count as money already spent.
- Compare two months side by side and inspect the breakdown by category.
- Import or export transactions as CSV or JSON. JSON preserves transaction IDs and recurring flags. Export files omit account settings and separate debt payment history.

## Try it locally

Clone the repository and run a local server with Python 3. No build step or package installation is required.

```sh
git clone https://github.com/deurai000/Budget-Planner.git
cd Budget-Planner
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost on port 8000](http://127.0.0.1:8000), select **Register**, and create a demo profile with a unique test password. Add a salary and a few expenses, then switch the language or theme in the header.

![Korean light theme showing category charts, monthly comparisons and transaction controls](docs/charts.png)

Both screenshots use fictional transactions.

## Privacy and limitations

**Use sample data only.** This is a portfolio project. The login separates local profiles, but anyone with access to the browser's storage can read or change the records.

- Transactions and session information live in unencrypted `localStorage`. Clearing site data removes local records. There is no cloud sync or password recovery.
- New passwords use salted PBKDF2 with SHA-256 via Web Crypto. Password hashing does not encrypt the budget.
- CSV and JSON files contain readable transaction details. Keep exports private and import only trusted files.
- The contact form previews a message locally. It does not deliver email. External font providers may receive requests when you are online.

## Project files

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Dashboard, transaction forms, and settings |
| [script.js](script.js) | Local profiles, calculations, charts, translations, and data transfer |
| [style.css](style.css) | Layout, themes, and print styles |
| [about.html](about.html), [contact.html](contact.html), [font.html](font.html) | Project notes, contact preview, and typeface selection |
