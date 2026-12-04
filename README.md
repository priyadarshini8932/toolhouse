# ToolHouse

Tools and hardware ecommerce store. Next.js + Tailwind frontend, Node/Express backend, MongoDB Atlas.

## Features
- Product grid with search, category, price, rating and sort filters
- Product detail page, cart drawer with quantity controls and a free-delivery progress bar
- Checkout (COD, UPI or card recorded as the chosen method) that saves orders in MongoDB
- AI assistant that understands a budget and tool words, e.g. "best drill under 3000"
- Prices and totals are recalculated on the server, and stock is checked at checkout

## Run locally
```bash
# backend
cd backend
cp .env.example .env        # Windows: copy .env.example .env, then add your MONGO_URI
npm install
npm run seed
npm run dev                 # http://localhost:5000

# frontend (second terminal)
cd frontend
cp .env.local.example .env.local   # Windows: copy .env.local.example .env.local
npm install
npm run dev                        # http://localhost:3000
```

## Environment variables
| File | Variable | Meaning |
|---|---|---|
| backend/.env | `MONGO_URI` | Atlas connection string ending in `/toolhouse?...` |
| backend/.env | `PORT` | API port, default 5000 |
| backend/.env | `CLIENT_ORIGIN` | Allowed frontend URL for CORS |
| frontend/.env.local | `NEXT_PUBLIC_API_URL` | Backend base URL, no trailing slash |

## API
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/products` | List products (`category`, `search`, `minPrice`, `maxPrice`, `rating`, `sort`) |
| GET | `/api/products/:id` | One product |
| GET | `/api/categories` | Category names |
| POST | `/api/orders` | Place an order `{ name, phone, address, payment, items: [{ productId, qty }] }` |
| GET | `/api/orders?phone=` | Orders for a phone number |
| POST | `/api/ai/chat` | `{ question }` returns an answer and up to 3 products |

## Deploy
1. Push to GitHub (never commit `.env`).
2. Render: Web Service, root `backend`, build `npm install`, start `npm start`, env `MONGO_URI` and `CLIENT_ORIGIN`.
3. Vercel: root `frontend`, env `NEXT_PUBLIC_API_URL` set to the Render URL.
4. Set `CLIENT_ORIGIN` on Render to the Vercel URL.

## Known limitations
No login yet, so orders are looked up by phone number. Online payment is not connected. Seed products are sample data.
