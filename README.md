# Sumukha Collections — ecommerce starter

A responsive React storefront with a traditional premium visual direction and an Express API starter.

## Brand assets\n- Your supplied Sumukha Collections logo is installed at `client/public/sumukha-logo.png` and used in the header and footer.\n\n## Included in this starter
- Saree catalogue, category filters and search
- Product detail modal
- Wishlist and shopping cart (browser local storage)
- Checkout form and Cash on Delivery demo order flow
- Order confirmation and browser-local order tracking
- Admin dashboard prototype (browser-local demo orders)
- WhatsApp chat links
- Express endpoints to create and verify Razorpay orders

## Run locally
Requires Node.js 18+.

```bash
npm run install:all
npm run dev
```

Storefront: http://localhost:5173  
API health: http://localhost:5000/api/health

## Configure WhatsApp
Create `client/.env`:
```env
VITE_WHATSAPP_NUMBER=91XXXXXXXXXX
```
Use the full country code and phone number, digits only.

## Configure Razorpay
1. Create a Razorpay business account and complete its required onboarding.
2. Copy `server/.env.example` to `server/.env`.
3. Add your Razorpay Key ID and Key Secret to the server environment only.
4. The frontend currently labels online payment as setup-required. Wire the `/api/payment/create-order` and `/api/payment/verify` endpoints to Razorpay Checkout before accepting real payments.
5. Test with Razorpay test mode first. Never put the Key Secret in frontend code.

## Important before going live
This is a starter/demo, not yet a production commerce system:
- Products are sample data and use remote sample imagery. Replace with your actual saree photos, prices, SKUs, descriptions and stock.
- Browser local storage is used for the demo cart, wishlist and orders. Add a persistent database (e.g. PostgreSQL/MongoDB) and server-side order APIs.
- The admin page is a prototype and has no authentication. Add secure admin login, role-based access, server-side validation and audit logging before publishing.
- Add real inventory reservation, shipping partner integration, GST/invoice rules, refund/return policy, privacy policy, terms, and customer notifications.
- Add real order tracking by integrating your courier/shipping provider.
- Configure HTTPS, production hosting, backups, monitoring, rate limiting and secret management.
- Confirm shipping fees, delivery timelines and COD availability by PIN code before displaying them as guaranteed.
- WhatsApp currently uses a placeholder number until you configure `VITE_WHATSAPP_NUMBER`.

## Suggested next steps
1. Share the shop WhatsApp number and logo/brand artwork.
2. Upload product images and details in a spreadsheet.
3. Decide shipping charges, free-shipping threshold, return policy and COD rules.
4. Set up Razorpay and a production database.
