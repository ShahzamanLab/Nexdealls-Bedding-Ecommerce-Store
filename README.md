# Nexdealls: bed linen and curtains store

A static storefront selling sheet sets, curtains, pillows and pillowcases in packs of 10, for hotels, rentals, retailers and homes. Plain HTML, CSS and JavaScript: no framework, no build step, no dependencies to install.

## Run it
Open `index.html` in a browser, or serve the folder:

    python3 -m http.server 8000

Then visit http://localhost:8000. To publish, upload the whole folder to any static host (Netlify, Vercel, GitHub Pages, cPanel).

## Pages
| File | Purpose |
|---|---|
| `index.html` | Home: banner slider, perks, promos, product grids, size guide, ordering steps |
| `shop.html` | All products; `?q=sheet`, `?q=curtain`, `?q=pillow` filter by name |
| `cart.html`, `checkout.html` | Cart editing and checkout form |
| `about.html`, `contact.html` | Company and enquiries |
| `privacy-policy.html`, `terms-and-conditions.html`, `refund-policy.html`, `shipping-policy.html` | Policies |
| 10 product pages (e.g. `black-satin-sheet-set.html`) | Product detail, built by `script.js` |

## Files
- `style.css`: all styling. Later blocks override earlier ones (v2, v3 and so on), so add changes at the **end**.
- `script.js`: product data, cards, product pages, cart, slider, scroll animation.
- `img/`: logo, card icons, product and banner photos.

## Products
| Product | Price per pack (USD) |
|---|---|
| Black Satin Sheet Set, Queen | 199.90 |
| Pink Satin Sheet Set, Queen | 169.90 |
| Navy Satin Sheet Set, Queen | 309.90 |
| Navy Linen Grommet Curtains, 84" | 320.00 |
| Charcoal Grey Sheer Curtains, 84" | 70.60 |
| Navy Plaid Blackout Curtains | 417.90 |
| Gusseted Hotel Pillows, Queen | 299.90 |
| Cooling Memory Foam Pillows, Queen | 379.90 |
| Black Satin Pillowcases, Queen | 99.90 |
| Red Mulberry Silk Pillowcases, Standard | 249.90 |

Only the default size has a price. Other sizes show "Price on request".

## Editing
- **Price or text:** edit the `P` and `Q` arrays at the top of `script.js`. Each row is name, description, pack contents, price, old price (not displayed), image 1, image 2.
- **Product page content:** edit `about` (text and features), `LOOK` (tint, layout, headline, highlights) and `faq`.
- **New product:** add it to `P` or `Q`, `SLUG`, `about` and `LOOK` in the same order; copy a product page and set its `data-id`; check `baseSize`, `sizes`, `material` and `care`, which depend on the product's position. Adding at the end is safest.
- **Perks section:** the `fill('#perks', ...)` call in `script.js`.
- **Colors:** the `:root` variables in `style.css` (the v2 block holds the active palette).
- **Header, menu, footer:** repeated in every HTML file, so change each one.

## Responsive behaviour
| Width | Layout |
|---|---|
| 1100px and below | Footer in 2 columns |
| 900px and below | Burger menu with submenus shown, single-column sections |
| 700px and below | Search on its own row, perks as 2 x 2 cards, larger tap targets |
| 520px and below | Product grids in 1 column |

Checked for sideways scrolling at 320px and 390px in headless Chromium on the home, shop, cart, checkout, about, contact, shipping policy and one product page. Test on a real iPhone and Android phone too.

## How the cart works
The cart is kept in the visitor's browser (`localStorage`, key `items`). It is not sent to any server.

## Before going live
- [ ] Connect payment: checkout currently places **no order** and takes no money.
- [ ] Connect the newsletter form: it stores nothing.
- [ ] The contact form only opens the visitor's email app.
- [ ] Replace `support@yourdomain.tld` everywhere, including `script.js`.
- [ ] Add the phone number and address on `contact.html`.
- [ ] Add the governing state or country in the terms.
- [ ] Review the policies for your business and laws.
- [ ] Check the home page claims: "30 Days Warranty" describes returns, not a warranty; "private security network" is unsupported while no payment provider is connected; confirm "Original Product" and "Global Shipping".
- [ ] Fonts load from Google Fonts, so they need an internet connection.
