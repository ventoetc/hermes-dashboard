# 🦀 Hermes Dashboard

> A sleek, self-hosted web UI for administering, backing up, and viewing Hermes Agent configuration files — built with React, Vite, Express, and shadcn/ui.

```
╔════════════════════════════════════════════════════════════════════════════════╗
║                        ██╗  ██╗███████╗██╗     ███████╗                        ║
║                        ██║ ██╔╝██╔════╝██║     ██╔════╝                        ║
║                        █████╔╝ █████╗  ██║     █████╗                          ║
║                        ██╔═██╗ ██╔══╝  ██║     ██╔══╝                          ║
║                        ██║  ██╗███████╗███████╗███████╗                        ║
║                        ╚═╝  ╚═╝╚══════╝╚══════╝╚══════╝                        ║
║                                                                              ║
║    ██╗   ██╗ ██████╗ ██████╗ ███████╗██████╗ ██╗   ██╗███████╗██████╗        ║
║    ██║   ██║██╔═══██╗██╔══██╗██╔════╝██╔══██╗██║   ██║██╔════╝██╔══██╗       ║
║    ██║   ██║██║   ██║██████╔╝█████╗  ██████╔╝██║   ██║█████╗  ██████╔╝       ║
║    ██║   ██║██║   ██║██╔══██╗██╔══╝  ██╔══██╗██║   ██║██╔══╝  ██╔══██╗       ║
║    ╚██████╔╝╚██████╔╝██║  ██║███████╗██║  ██║╚██████╔╝███████╗██║  ██║       ║
║     ╚═════╝  ╚═════╝ ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚═╝  ╚═╝       ║
║                                                                              ║
║         ██████╗ ███████╗ ██████╗██╗  ██╗ ██████╗ ██████╗ ███████╗            ║
║         ██╔══██╗██╔════╝██╔════╝██║  ██║██╔═══██╗██╔══██╗██╔════╝            ║
║         ██████╔╝█████╗  ██║     ███████║██║   ██║██████╔╝███████╗            ║
║         ██╔══██╗██╔══╝  ██║     ██╔══██║██║   ██║██╔══██╗╚════██║            ║
║         ██████╔╝███████╗╚██████╗██║  ██║╚██████╔╝██║  ██║███████║            ║
║         ╚═════╝ ╚══════╝ ╚═════╝╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═╝╚══════╝            ║
╚════════════════════════════════════════════════════════════════════════════════╝
```

---

## ✨ Features

| Tab | Description |
|-----|-------------|
| **📁 Files** | View, edit, download core Hermes files: `SOUL.md`, `MEMORY.md`, `USER.md`, `config.yaml`, sessions, backups |
| **🎨 Showcase** | 9-tab shadcn/ui component gallery (Buttons, Inputs, Data Display, Feedback, Navigation, Forms, Overlays, Advanced, Charts) |
| **💾 Backups** | List, create, view, download Hermes backups via `hermes sessions export` |

---

## 🔐 Access

- **Password:** `hermes123` (bcrypt hash in `.env` as `PASSWORD_HASH`)
- **Auth:** JWT cookie, 24h expiry, httpOnly + secure (production)

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           BROWSER (HTTPS)                               │
│                    https://<tunnel>.trycloudflare.com                   │
└─────────────────────────────────┬───────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                        VITE DEV SERVER (5173)                           │
│  • React 18 + TypeScript + Tailwind CSS + shadcn/ui                     │
│  • Proxy: /api/* → http://localhost:3001                                │
│  • allowedHosts: tunnel domains + localhost                             │
└─────────────────────────────────┬───────────────────────────────────────┘
                                  │ /api/*
                                  ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                      EXPRESS API SERVER (3001)                          │
│  • JWT auth (bcrypt password)                                           │
│  • File APIs: /api/files/{soul,memory,user,config,sessions,backups}     │
│  • Write API: /api/files/write (restricted dirs)                        │
│  • Backup API: /api/backup/create → `hermes sessions export`            │
│  • Download API: /api/download/{session,backup}/:filename               │
│  • CORS: http://localhost:5173 + credentials                            │
└─────────────────────────────────┬───────────────────────────────────────┘
                                  │ fs / hermes CLI
                                  ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                        HERMES AGENT FILESYSTEM                          │
│  ~/.hermes/                                                             │
│  ├── SOUL.md                    # Agent personality / identity          │
│  ├── config.yaml                # Hermes configuration                  │
│  ├── memories/                                                            │
│  │   ├── MEMORY.md              # Long-term agent memory                │
│  │   └── USER.md                # User profile                          │
│  ├── sessions/                  # Session JSONL files                   │
│  └── cron/                      # Cron job configs                      │
│                                                                         │
│  /home/charl/hermes-backups/    # Backup exports (.jsonl, .tar.gz)      │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ (tested on 22.22.1)
- Hermes Agent installed (`hermes` CLI in PATH)
- Cloudflare `cloudflared` for tunneling (optional, for HTTPS)

### Install
```bash
git clone https://github.com/YOUR_USERNAME/hermes-dashboard.git
cd hermes-dashboard
npm install
```

### Configure
Copy the example environment and fill in your values:
```bash
cp .env.example .env
# Edit .env with your JWT_SECRET and PASSWORD_HASH
```

Generate password hash:
```bash
echo -n "yourpassword" | npx bcrypt
```

> **Note:** The `config.yaml`, `MEMORY.md`, and `USER.md` in this repo are **sanitized templates** with placeholder values. The dashboard reads actual Hermes config from `~/.hermes/` at runtime. Copy templates to your Hermes home if needed:
```bash
cp config.yaml ~/.hermes/config.yaml
cp MEMORY.md ~/.hermes/memories/MEMORY.md
cp USER.md ~/.hermes/memories/USER.md
```

### Run (All-in-One)
```bash
# Terminal 1: Express API
npm run dev:server

# Terminal 2: Vite Dev Server
npm run dev:client

# Terminal 3: Cloudflare Tunnel (optional, for HTTPS)
cloudflared tunnel --url http://localhost:5173
```

Or concurrently:
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | `{password}` → JWT cookie |
| POST | `/api/auth/logout` | Clear cookie |
| GET | `/api/auth/status` | Verify token |

### Files (all require auth)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/files/soul` | Read SOUL.md |
| GET | `/api/files/memory` | Read MEMORY.md |
| GET | `/api/files/user` | Read USER.md |
| GET | `/api/files/config` | Read config.yaml |
| GET | `/api/files/sessions` | List session files |
| GET | `/api/files/backups` | List backup files |
| GET | `/api/files/session/:filename` | Read session file |
| GET | `/api/files/backup/:filename` | Read backup file |
| POST | `/api/files/write` | Write file (restricted dirs) |

### Backups
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/backup/create` | Create backup via `hermes sessions export` |
| GET | `/api/download/backup/:filename` | Download backup |
| GET | `/api/download/session/:filename` | Download session |

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, TypeScript, Vite 5 |
| UI | shadcn/ui (Radix UI primitives), Tailwind CSS |
| Backend | Express 4, TypeScript, tsx |
| Auth | bcryptjs, jsonwebtoken, cookie-parser |
| Validation | Zod |
| Icons | lucide-react |
| Theming | next-themes (dark/light) |
| Forms | react-hook-form + zod |
| Notifications | sonner |

---

## 📦 Key Dependencies

```json
{
  "dependencies": {
    "@fontsource-variable/geist": "^5.2.9",
    "@radix-ui/react-*": "36 packages",
    "bcryptjs": "^2.4.3",
    "express": "^4.19.2",
    "jsonwebtoken": "^9.0.2",
    "react-router-dom": "^7.17.0",
    "sonner": "^2.0.7",
    "zod": "^3.23.8"
  }
}
```

---

## 🌐 Tunnel URLs (Ephemeral)

| Date | Tunnel URL | Notes |
|------|------------|-------|
| 2026-06-11 | `https://manufacture-guides-contain-housewares.trycloudflare.com` | Expired |
| 2026-06-11 | `https://mechanics-caroline-minds-luther.trycloudflare.com` | Expired |
| 2026-06-12 | `https://wichita-eagles-originally-kidney.trycloudflare.com` | **Current** |

> ⚠️ Quick tunnels are ephemeral — URL changes on every restart. For stable URL, create a [named Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/connections/connect-apps/) (requires Cloudflare account + domain).

---

## 🔧 Troubleshooting

### Port already in use
```bash
# Kill processes on 3001 / 5173
fuser -k 3001/tcp 5173/tcp
# or
pkill -f "tsx server/index.ts"
pkill -f "vite"
```

### CORS errors
- Ensure Vite proxy matches Express CORS origin (`http://localhost:5173`)
- Check `allowedHosts` in `vite.config.ts` includes tunnel domain

### Auth fails
- Verify `.env` has `PASSWORD_HASH` set (bcrypt hash)
- Check browser cookies allowed for tunnel domain

### hermes CLI not found
- Ensure `hermes` is in PATH for the server process
- Test: `hermes --version` in same shell

---

## 📁 Project Structure

```
hermes-dashboard/
├── .env                      # Secrets (JWT_SECRET, PASSWORD_HASH)
├── .gitignore
├── components.json           # shadcn/ui config
├── eslint.config.js
├── index.html
├── package.json
├── postcss.config.js
├── README.md                 # ← You are here
├── SESSION_LOG.md            # Detailed session history
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── tsconfig.server.json
├── vite.config.ts
├── public/
├── server/
│   └── index.ts              # Express API (254 lines)
└── src/
    ├── App.tsx               # Main app + routing
    ├── main.tsx              # Entry point
    ├── components/
    │   ├── ui/               # shadcn/ui components (30+)
    │   ├── layout/           # Sidebar, Header, etc.
    │   ├── files/            # File editor/viewer
    │   ├── showcase/         # 9-tab component gallery
    │   └── backups/          # Backup management
    ├── hooks/                # useAuth, useToast, etc.
    ├── lib/                  # utils, api client
    ├── pages/                # File, Showcase, Backup pages
    └── styles/               # globals.css
```

---

## 📝 License

MIT — Built for Hermes Agent by Clawdia 🦀

---

> **Handoff Note:** This dashboard is fully functional. All fixes complete as of 2026-06-12. See `SESSION_LOG.md` for full history.