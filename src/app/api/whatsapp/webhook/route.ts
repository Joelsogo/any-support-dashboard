import { NextRequest, NextResponse } from "next/server";

/**
 * WhatsApp Business Cloud API Webhook
 *
 * GET  – verification challenge from Meta
 * POST – incoming messages / status updates
 *
 * Docs: https://developers.facebook.com/docs/whatsapp/cloud-api/webhooks
 */

const VERIFY_TOKEN = process.env.WHATSAPP_VERIFY_TOKEN || "any-support-verify-token";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const mode = searchParams.get("hub.mode");
  const token = searchParams.get("hub.verify_token");
  const challenge = searchParams.get("hub.challenge");

  if (mode === "subscribe" && token === VERIFY_TOKEN) {
    console.log("[WhatsApp] Webhook verified");
    return new NextResponse(challenge, { status: 200 });
  }

  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Basic structure validation
    if (body.object !== "whatsapp_business_account") {
      return NextResponse.json({ status: "ignored" }, { status: 200 });
    }

    for (const entry of body.entry ?? []) {
      for (const change of entry.changes ?? []) {
        if (change.field !== "messages") continue;

        const value = change.value;
        const messages = value.messages ?? [];
        const statuses = value.statuses ?? [];
        const contacts = value.contacts ?? [];

        // Incoming message
        for (const message of messages) {
          const from = message.from; // WhatsApp ID (phone number)
          const type = message.type;
          const timestamp = message.timestamp;

          let text = "";
          if (type === "text") {
            text = message.text?.body ?? "";
          } else if (type === "image") {
            text = "[Image received]";
            // In production: download media using media ID
          }

          console.log("[WhatsApp] Incoming message", {
            from,
            type,
            text,
            timestamp,
            contactName: contacts[0]?.profile?.name,
          });

          // TODO: upsert Ticket + Message in your database
          // await createOrUpdateTicketFromWhatsApp({ from, text, ... })
        }

        // Delivery / read receipts
        for (const status of statuses) {
          console.log("[WhatsApp] Status update", {
            id: status.id,
            status: status.status, // sent | delivered | read | failed
            timestamp: status.timestamp,
          });
          // TODO: update Message.status in DB
        }
      }
    }

    // Always return 200 quickly so Meta does not retry
    return NextResponse.json({ status: "ok" }, { status: 200 });
  } catch (err) {
    console.error("[WhatsApp] Webhook error", err);
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
