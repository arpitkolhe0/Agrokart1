# 🌾 Agricultural E-Commerce — Setup Guide

## Prerequisites

Make sure you have these installed before starting:

| Tool | Version | Download |
|------|---------|----------|
| **Node.js** | v18+ | [nodejs.org](https://nodejs.org/) |
| **pnpm** | v8+ | Run: `npm install -g pnpm` |
| **Python** | 3.11 or 3.12 ⚠️ | [python.org](https://www.python.org/downloads/) |
| **MongoDB** | 7.0+ | [mongodb.com](https://www.mongodb.com/try/download/community) |

> ⚠️ **Python 3.14 is NOT supported** — some dependencies (`pydantic-core`) don't build on 3.14 yet. Use **Python 3.11 or 3.12**.

> ⚠️ **Windows users**: When installing Python, check **"Add Python to PATH"** during installation!

---

## Quick Setup (Windows)

```powershell
# Clone the repo and cd into it, then:
pnpm run setup-windows
```

This single command will:
1. ✅ Check that Node.js, pnpm, Python, and MongoDB are installed
2. ✅ Create a Python virtual environment (`.venv`)
3. ✅ Install all Python backend dependencies
4. ✅ Install all Node.js frontend dependencies
5. ✅ Generate the Prisma client
6. ✅ Verify `.env` files exist

---

## Quick Start (All Platforms)

```bash
pnpm run start-all
```
This starts **both** servers with color-coded output:
- 🔵 **Backend (FastAPI)**: http://localhost:8000
- 🟣 **Frontend (Next.js)**: http://localhost:3000
- 📖 **API Docs (Swagger)**: http://localhost:8000/docs

Press `Ctrl+C` to stop everything.

---

## 🌐 Share Website Publicly (Anyone Can Access)

Use Cloudflare Tunnel to create a free public URL — **no signup or password required**.

### Quick Method (Recommended)

**Step 1:** Make sure the project is already running:
```bash
pnpm run start-all
```

**Step 2:** In a **new terminal**, run:
```bash
pnpm run share-public
```

This will:
1. ✅ Start a Cloudflare Tunnel
2. ✅ Automatically find your public URL
3. ✅ Copy the URL to your clipboard
4. ✅ Display the URL in the terminal

> The URL looks like: `https://random-words.trycloudflare.com`

### Manual Method

If the script doesn't work, you can do it manually:

**Step 1:** Start the tunnel:
```bash
npx cloudflared tunnel --url http://localhost:3000
```

**Step 2:** In another terminal, find your public URL:
```powershell
(Invoke-WebRequest -Uri "http://127.0.0.1:20241/quicktunnel" -UseBasicParsing).Content
```

> If port `20241` doesn't work, try `20242`, `20243`, etc.

### Important Notes

| Item | Detail |
|------|--------|
| 🔄 **New URL each restart** | You get a new random URL every time you start the tunnel |
| ⏳ **Keep terminals open** | Both `start-all` and the tunnel must stay running |
| 🆓 **Free & no signup** | Cloudflare Quick Tunnels require no account |
| 🔒 **HTTPS included** | The public URL is automatically secured with HTTPS |

---

## Manual Setup (Step-by-Step)

### 1. Install Node.js Dependencies

```bash
pnpm install
```

### 2. Generate Prisma Client

```bash
pnpm exec prisma generate
```

### 3. Create Python Virtual Environment

**Windows (PowerShell):**
```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

**Windows (CMD):**
```cmd
python -m venv .venv
.venv\Scripts\activate.bat
```

**macOS / Linux:**
```bash
python3 -m venv .venv
source .venv/bin/activate
```

### 4. Install Python Dependencies

```bash
pip install -r backend/requirements.txt
```

### 5. Start MongoDB

Make sure MongoDB is running on `localhost:27017`. 

**Windows:** Start the MongoDB service or run:
```cmd
mongod --dbpath C:\data\db
```

**macOS (Homebrew):**
```bash
brew services start mongodb-community
```

### 6. Start the Backend (Terminal 1)

**Windows:**
```cmd
.venv\Scripts\activate.bat
uvicorn backend.app.main:app --reload --host 0.0.0.0 --port 8000
```

**macOS / Linux:**
```bash
source .venv/bin/activate
uvicorn backend.app.main:app --reload --host 0.0.0.0 --port 8000
```

### 7. Start the Frontend (Terminal 2)

```bash
pnpm dev
```

---

## Environment Variables

### `.env` (Prisma / JWT)
```env
DATABASE_URL=file:./backend.db
JWT_SECRET=dev_jwt_secret_change_me
```

### `.env.local` (Next.js → FastAPI connection)
```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```

### Optional: Razorpay (add to `.env.local` if needed)
```env
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxx
RAZORPAY_KEY_SECRET=your_secret_here
```

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm run setup-windows` | Full Windows setup (venv + deps + prisma) |
| `pnpm run start-all` | Start both backend & frontend (cross-platform) |
| `pnpm dev` | Start only Next.js frontend |
| `pnpm run start-backend` | Start only FastAPI backend |
| `pnpm run share-public` | Create a public URL to share your website |
| `pnpm build` | Build production bundle |
| `pnpm lint` | Run ESLint |

---

## Architecture

```
├── app/                    # Next.js App Router (frontend pages)
│   ├── api/                # Next.js API routes (serverless backend)
│   ├── admin/              # Admin dashboard pages
│   ├── cart/               # Shopping cart
│   ├── products/           # Product listing
│   └── ...
├── backend/                # Python FastAPI backend
│   └── app/main.py         # FastAPI application (MongoDB)
├── components/             # React UI components
├── prisma/                 # Prisma ORM (SQLite)
│   └── schema.prisma       # Database schema
├── scripts/                # Setup & start scripts
│   ├── setup-windows.bat   # Windows setup automation
│   ├── start-all.js        # Cross-platform start script
│   └── start-all-windows.bat
├── .env                    # Database & JWT config
├── .env.local              # API URL config
└── backend.db              # SQLite database file
```

---

## Troubleshooting

### "pydantic-core build failed" during `pip install`
→ You're using Python 3.14+. Downgrade to **Python 3.11 or 3.12**.

### "MongoDB connection failed"
→ Make sure MongoDB is running on `localhost:27017`.

### "Port 3000 is in use"
→ Next.js will automatically try port 3001. Check the terminal output for the actual URL.

### Prisma generate fails
→ Run `pnpm approve-builds` first, then try `pnpm exec prisma generate` again.
