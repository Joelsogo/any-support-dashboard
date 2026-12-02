# Any Support — Engineering Technical Support Dashboard

Modern technical support dashboard with **WhatsApp Business** integration.  
Built with **Next.js 16**, **React 19**, **TypeScript** and **Tailwind CSS**.

**Official WhatsApp Business line:** `+234 816 478 0297` (08164780297)

## Features

- Priority account cards & ticket queues
- Real-time style conversation panel
- WhatsApp channel detection + WhatsApp-styled chat UI
- Production-ready WhatsApp Cloud API webhook & client
- Fully typed domain model

## Quick Start

```bash
npm install
cp .env.example .env.local
# Fill in your Meta WhatsApp credentials
npm run dev
```

Open http://localhost:3000

## WhatsApp Integration (Real)

Phone numbers alone are **not enough**. You need a Meta Business account + WhatsApp Business API setup.

### 1. Meta Developer Setup

1. Go to [developers.facebook.com](https://developers.facebook.com/)
2. Create / select an App → Add **WhatsApp** product
3. In WhatsApp → API Setup:
   - Copy **Phone number ID**
   - Generate a **temporary** or **permanent** Access Token
4. Add your business number (`+2348164780297`) if not already registered
5. Set webhook URL to your deployed endpoint, e.g.  
   `https://your-domain.com/api/whatsapp/webhook`
6. Verify token: use the same value as `WHATSAPP_VERIFY_TOKEN` in `.env`

### 2. Environment Variables

```env
WHATSAPP_TOKEN=EAAxxxx...
WHATSAPP_PHONE_NUMBER_ID=123456789012345
WHATSAPP_VERIFY_TOKEN=any-support-verify-token
WHATSAPP_APP_SECRET=your_app_secret
WHATSAPP_BUSINESS_NUMBER=+2348164780297
```

### 3. Webhook

- `GET /api/whatsapp/webhook` → Meta verification
- `POST /api/whatsapp/webhook` → Incoming messages + status updates

See `src/app/api/whatsapp/webhook/route.ts` and `src/services/whatsapp.ts`.

### 4. Sending messages

```ts
import { sendWhatsAppText } from "@/services/whatsapp";

await sendWhatsAppText("+2348164651948", "Hello from support!");
```

> **Note:** Outside the 24-hour customer service window you must use approved **Message Templates**.

## Project Structure

```
src/
├── app/
│   ├── page.tsx
│   └── api/whatsapp/webhook/route.ts
├── components/          # Sidebar, PriorityCards, TicketTable, ChatPanel
├── data/mockData.ts
├── services/whatsapp.ts # Cloud API client
└── types/support.ts
```

## Production Checklist

- [ ] Meta Business verification
- [ ] Permanent system user token
- [ ] Webhook signature verification (`X-Hub-Signature-256`)
- [ ] Persist tickets/messages in a database
- [ ] Template message management
- [ ] Rate limiting & error handling

---

**Owner:** Joelsogo  
**Business WhatsApp:** +234 816 478 0297
