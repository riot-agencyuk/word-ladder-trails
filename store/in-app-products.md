# In-app products

Create these in App Store Connect (Monetization > In-App Purchases / Subscriptions) and Google Play Console (Monetize > Products). The IDs must match exactly.

## Trail Pass (auto-renewable subscriptions)

Subscription group: **Trail Pass** (Apple). On Google Play: one subscription per row, one base plan each, plus a 7-day free-trial offer for new customers.

| Product ID | Duration | Price | Free trial | Display name | Description |
|---|---|---|---|---|---|
| `wlt_pass_yearly` | 1 year | $19.99 | 7 days | Trail Pass (Yearly) | Archive, unlimited practice, all packs and hints. |
| `wlt_pass_monthly` | 1 month | $2.99 | 7 days | Trail Pass (Monthly) | Archive, unlimited practice, all packs and hints. |

Put yearly at a higher service level than monthly in the Apple group, so switching works as an upgrade.

## Hint packs (consumable)

| Product ID | Price | Display name | Description |
|---|---|---|---|
| `wlt_hints_5` | $0.99 | 5 Hints | Five hints for when you're stuck. |
| `wlt_hints_15` | $1.99 | 15 Hints | Fifteen hints for when you're stuck. |
| `wlt_hints_50` | $4.99 | 50 Hints | Fifty hints for when you're stuck. |

## Theme packs (non-consumable)

| Product ID | Price | Display name | Description |
|---|---|---|---|
| `wlt_pack_holidays` | $1.99 | Holidays Pack | 40 holiday-themed trails. |
| `wlt_pack_space` | $1.99 | Space Pack | 40 space-themed trails. |
| `wlt_pack_football` | $1.99 | Football Pack | 40 football-themed trails. |
| `wlt_pack_halloween` | $1.99 | Halloween Pack | 40 Halloween-themed trails. |
| `wlt_pack_garden` | $1.99 | Garden Pack | 40 garden-themed trails. |
| `wlt_pack_travel` | $1.99 | Travel Pack | 40 travel-themed trails. |
| `wlt_packs_all` | $7.99 | All 6 Packs | Every theme pack: 240 trails. |

Apple needs a review screenshot for each product: use `store/screenshots/iphone-6.9/5-trail-pass.png` for the subscriptions and `4-theme-packs.png` for the packs. For hints, take a screenshot of the Get hints screen (tap Hint with 0 hints left).
