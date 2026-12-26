# Refined monthly comparison

Review branch: `feat/refined-financial-comparison`. Based on the source used for the existing deployed monthly financial health service. This redesign has not been deployed to production.

## Design changes

- A month-specific insight leads the section, followed by a four-measure trading table.
- Revenue, gross profit, operating expenses and operating profit now sit together. The current-period column has a subtle tint; operating profit is emphasised with larger figures and a gold rule.
- Movements include both GBP and percentage changes, with explicit increase/decrease text. Higher costs are amber; rising revenue/profit and lower costs use restrained green. The context note explains that increased spending can reflect activity.
- Cash, customer invoices and supplier balances are separated into a neutral working-capital panel. These balance changes are not presented as profit outcomes.
- Budget cards show only the revenue and operating-profit plans supplied by the fictional dataset. There are no repeated “Not set” fields and no invented budgets.
- On mobile, each trading measure becomes a three-column comparison row with visible period labels. The layout does not require horizontal scrolling. The table retains column and row header associations for assistive technology.
- Native month selection updates every panel. January explains that no earlier month is available. Initial comparison content is server-rendered, so it remains readable without JavaScript.

## Review

See `comparison-1440.png`, `comparison-768.png` and `comparison-375.png`. Full dashboard screenshots are included as well.

Download `review-preview.zip`, extract it, and open `index.html` in your normal browser. Navigate to the monthly service and select a month. The ZIP is a noindex review copy, not the production build. A hosted review link still requires a configured HTTP preview portal; none is configured here. The test server on port 3000 needs restarting after environment sleep.

## Validation

- `npm test`: 9 tests passed, including February's specific values, every month's calculations, zero denominators, unchanged/decreasing values and first-month handling.
- `npm run check`: zero errors, warnings and hints.
- Noindex production build: 16 pages built successfully.
- Chromium checks on the built output at 375, 768 and 1440 widths: correct panel sizes and values, all six months update, no horizontal overflow, keyboard selection retains focus, no uncaught page errors, and comparison content works without JavaScript.
- axe-core A/AA checks on the service/contact layouts at mobile and desktop found no violations; some colour-contrast cases require manual review. Screenshots were visually inspected. These checks are not a full accessibility certification.

The existing financial data, prices, PDF, contact routing, other services and My Money integration are unchanged. The new helper `src/lib/financial-comparison.ts` supplies the same comparison model to server rendering and browser updates, preventing the two views from diverging.

To regenerate the new downloadable preview from a noindex `dist` build:

```text
python3 scripts/package-review-preview.py docs/refined-financial-comparison
```

The expanded offline directory is ignored by Git. Review before publishing to `gh-pages`.
