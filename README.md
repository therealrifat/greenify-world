# Greenify World

**Smart Waste Collection & Recycling Platform**

## Purpose

Greenify World connects homes and businesses with dependable waste pickup, transparent pricing based on recorded weight, and responsible recycling — all from one dashboard. Customers request pickups and track/pay for collections, admins review requests and manage categories, service areas, and operators, and operators record collected weights and recycling records. An AI chat assistant helps users choose waste categories, understand recycling, and follow the collection process.

## Live Link

- **Live app:** `<!-- Add your deployed frontend URL here (e.g. https://greenify-world.vercel.app) -->`
- **GitHub repository:** [https://github.com/therealrifat/greenify-world](https://github.com/therealrifat/greenify-world)

## Key Features

- **Customer portal:** browse active waste categories and service areas, multi-step pickup request flow (category -> estimated quantity -> pickup details -> review/submit), track requests, view invoices, and pay online.
- **Admin portal:** manage waste categories and pricing per kg, service areas, operators, review/approve or reject pickup requests, and assign operators.
- **Operator portal:** view assigned pickups, update pickup date, record actual collected weight, generate invoices, and log recycling records.
- **Online payments:** SSLCommerz integration with success/fail/cancel callbacks and payment records.
- **AI chat assistant (Gemini):** floating chat widget with markdown replies, loading indicator, friendly errors, multiple messages in flight, and saved history. Grounded in live active categories from MongoDB plus Greenify platform context — explains/suggests waste categories, explains plastic/paper/glass/metal recycling, guides pickup requests and the collection process, shares waste reduction tips, and answers general recycling questions.
- **Public site:** hero, waste category carousel, how-it-works, recycling awareness tips, impact stats, and FAQ.
- **Authentication:** better-auth with MongoDB adapter.

## Project Structure

```text
greenify-world/
├── api/    # Express 5 ESM API (MongoDB, Gemini, SSLCommerz)
└── web/    # Next.js 16 App Router frontend (React 19, TypeScript, Tailwind v4, shadcn)
```

There is no root package manager workspace. Run commands from `api/` or `web/`.

## Tech Stack

| Area | Stack |
| --- | --- |
| Web | Next.js 16.5, React 19, TypeScript (strict), Tailwind CSS v4, shadcn (`base-nova`, `lucide`), better-auth, `react-markdown`, Sonner toasts |
| API | Express 5 (ESM), MongoDB driver, `@google/genai` (Gemini), `cors`, `dotenv`, `sslcommerz-lts` |
| Database | MongoDB database `greenify-world` |

## Getting Started

### 1. Prerequisites

- Node.js and npm
- MongoDB (local or Atlas)
- Gemini API key and model name (for chat)
- SSLCommerz sandbox/live credentials (for payments)

### 2. Environment variables

`.env*` files are gitignored. Create `api/.env` and `web/.env.local` with your own values (no real secrets are committed).

| File | Variable | Description / Example |
| --- | --- | --- |
| `api/.env` | `PORT` | API port, default `5000` |
| `api/.env` | `MONGO_DB_CLIENT_STRING` | MongoDB connection string, e.g. `mongodb://localhost:27017` |
| `api/.env` | `GEMINI_API_KEY` | Google Gemini API key |
| `api/.env` | `GEMINI_AI_MODEL` | Gemini model name used by `ai.interactions.create` |
| `api/.env` | `SSLCOMMERZ_STORE_ID` | SSLCommerz store ID |
| `api/.env` | `SSLCOMMERZ_STORE_PASSWORD` | SSLCommerz store password |
| `api/.env` | `SSLCOMMERZ_STORE_IS_LIVE` | `"true"` for live, otherwise sandbox |
| `api/.env` | `CLIENT_HOST_URL` | Frontend URL for payment redirects, e.g. `http://localhost:3000` |
| `api/.env` | `SERVER_HOST_URL` | API URL for payment callbacks, e.g. `http://localhost:5000` |
| `web/.env.local` | `NEXT_PUBLIC_API_BASE_URL` | API base URL, e.g. `http://localhost:5000` |
| `web/.env.local` | `MONGO_DB_CLIENT_STRING` | MongoDB connection string (web auth) |
| `web/.env.local` | `BETTER_AUTH_URL` | better-auth base URL, e.g. `http://localhost:3000` |

### 3. Install and run

```bash
# API (terminal 1)
cd api
npm install
npm run dev        # nodemon src/server.js -> http://localhost:5000
# or: npm start    # node src/server.js

# Web (terminal 2)
cd web
npm install
npm run dev        # http://localhost:3000
```

Other commands:
- Web (`cd web`): `npm run build`, `npm run start`, `npm run lint`
- API (`cd api`): `npm start`
- Note: `api` uses `nodemon` in `dev` but does not declare it in `package.json`; install it locally or globally if missing. No test runner is configured in either package.

## Data / MongoDB Collections

Database: `greenify-world` (`api/src/config/db.js`).

| Collection | Description |
| --- | --- |
| `categories` | Waste categories (`name`, `description`, `pricePerKg`, `imageUrl`, `status`, `acceptedExamples`) |
| `services-area` | Service areas (`name`, `cityOrDistrict`, `description`, `status`) |
| `user` | User accounts (better-auth + profile/status/role fields) |
| `request-pickup` | Pickup requests (items, quantities, fee, address/area, date/time slot, assigned operator, actual weight, payment status) |
| `payments` | Payment records |
| `recycleRecords` | Recycling records created by operators |

Shared TypeScript types: `web/src/lib/categories.ts`, `web/src/lib/areas.ts`, `web/src/type/customer.ts`.

## API Endpoints

Base path: `/api` (`api/src/routes/index.js`).

| Group | Examples |
| --- | --- |
| `/api/public` | `GET /active-categories` |
| `/api/chats` | `POST /general` — body `{ "message": "..." }`, returns `{ "reply": "..." }` |
| `/api/customer` | `GET/POST /request-pickup`, `GET /request-pickup/:id`, `GET /request-pickup/details/:reqId`, `GET /active-categories`, `GET /active-areas`, `GET/PATCH /profile/:id`, `PATCH /request/payment/:id`, `POST /pay-now`, `POST /success`, `POST /fail`, `POST /cancel` |
| `/api/admin` | `GET/POST /categories`, `GET/PATCH/DELETE /category/:id`, `GET/POST /service-area`, `PATCH/DELETE /service-area/:id`, `GET /users`, `GET/DELETE/PATCH /operators`, `GET /pickup-requests`, `GET /pickup-request/:id`, `PATCH /pickup-request/op-assign/:id`, `PATCH /pickup-request/status/:id` |
| `/api/operator` | `GET /pickup-request/:id`, `GET /pickup-request/:id/details`, `PATCH /pickup-date/:id`, `PATCH /updateActualWeight/:id`, `PATCH /createInvoice/:id`, `GET/POST /recycle-record/:id` |

## AI Chat Assistant

Flow: `web/src/components/chat/chat-widget.tsx` -> `chatwithChatbot()` (`web/src/lib/actions/customer.ts`) -> `POST /api/chats/general` (`api/src/modules/chat/chat.routes.js`) -> MongoDB active categories + Gemini `interactions.create` -> `{ reply }`.

- On each message, the API queries `categories` (`status: "active"`) and includes that list plus Greenify platform context in the prompt.
- No LLM tool/function calling is used: one DB read + one Gemini call per message.
- The widget shows a typing/loading state, displays server errors in chat, allows multiple messages in flight, saves history to `localStorage`, and renders markdown replies.

## Collection Process

1. Customer submits a collection request (Dashboard > Request Pickup: categories -> estimated quantity -> pickup details -> review/submit).
2. Admin reviews the request, confirms area coverage, and assigns an operator.
3. Operator collects the waste on the scheduled date/time and records actual weight.
4. Customer reviews the final fee and pays through the secure payment flow.
5. Waste is sorted and processed/recycled, with recycling records logged by operators.
