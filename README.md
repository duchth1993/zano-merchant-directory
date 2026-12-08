# 🗺️ Zano Merchant Directory

> **Discover where you can spend $ZANO today.**

A modern, interactive web application that aggregates and visualizes every platform, merchant, and service where Zano can be spent or utilized — bridging the gap between protocol utility and real-world adoption.

![Zano Merchant Directory Demo](https://img.shields.io/badge/Live-Demo-16D1D6?style=for-the-badge&logo=vercel&logoColor=white)
![Built with React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38BDF8?style=for-the-badge&logo=tailwind-css&logoColor=white)

---

## 🌐 Live Demo

👉 **[Zano Merchant Directory — Live](https://your-vercel-link.vercel.app)**

---

## 📸 Screenshots

![Zano Merchant Directory UI](./screenshot.png)

*Dark-themed, brand-aligned interface with interactive Leaflet map and glassmorphism merchant cards.*

---

## 💡 Why This Matters for Zano

Zano's ecosystem is growing rapidly:

- **AEON Pay** — 50M+ merchants across Nigeria, Vietnam, Philippines, Bangladesh, Brazil.
- **CardsRelay** — 1,600+ brand gift cards (Amazon, Netflix, ChatGPT).
- **Freedom Wallet** — In-app Zano alias registration.
- **ZanoNames** — Upcoming tradable alias marketplace.
- **Swapter, MEXC** — Swap & trading platforms.

**The problem:** All these integrations are scattered across blog posts, tweets, and partner sites. New users have no single place to answer the question: *"Where can I actually use ZANO?"*

**The solution:** This directory centralizes everything — with an interactive map, category filters, and direct links — making Zano's real-world utility instantly discoverable.

This directly supports Zano's **merchant onboarding priority** (highlighted in Monthly Project Update #24) and helps convert curious users into active spenders.

---

## ✨ Features

- 🗺️ **Interactive Map** — Leaflet map with CartoDB Dark Matter tiles (matches Zano's dark aesthetic) and custom cyan glowing markers.
- 🏷️ **Category Filters** — Filter merchants by: Retail & Payments, Gift Cards, Wallets & Identity, Exchanges & Swaps.
- 🎨 **Brand-Aligned UI** — Built with official Zano brand kit colors:
  - Dark Navy `#0C0C3A` background
  - Cyan `#16D1D6` primary accent
  - Purple `#601FFF` → `#A366FF` gradient accents
- 🔗 **Click-to-Fly** — Click any merchant card and the map smoothly flies to its location.
- 📱 **Responsive** — Two-column grid on desktop, stacked layout on mobile.
- 🌑 **Dark Mode First** — Privacy-focused aesthetic that matches Zano's identity.
- 🧩 **JSON-Driven Data** — Easy for the community to submit PRs adding new merchants.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18 (Vite) |
| **Styling** | Tailwind CSS + shadcn/ui |
| **Icons** | Lucide React |
| **Maps** | React-Leaflet + CartoDB Dark Matter |
| **Data** | JSON (static, easily extendable) |
| **Deployment** | Vercel (free tier) |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/ducpickbigwin/zano-merchant-directory.git
cd zano-merchant-directory



# Install dependencies
npm install

# Start development server
npm run dev
