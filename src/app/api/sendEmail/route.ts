import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email address").max(200),
  location: z.string().trim().max(150).optional().default(""),
  price: z.string().trim().max(100).optional().default(""),
  company: z.string().trim().max(150).optional().default(""),
  message: z.string().trim().min(5, "Message is too short").max(5000),
  website: z.string().max(200).optional().default(""),
});

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid form data." },
        { status: 400 }
      );
    }

    // Honeypot check: silently accept bot submissions without sending email
    if (parsed.data.website) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("RESEND_API_KEY is not configured.");
      return NextResponse.json(
        { error: "Email service is temporarily unavailable." },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);
    const { name, email, location, price, company, message } = parsed.data;

    const emailContent = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Location: ${location || "Not provided"}`,
      `Budget: ${price || "Not provided"}`,
      `Company: ${company || "Not provided"}`,
      `Message:\n${message}`,
    ].join("\n");

    const response = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev",
      to: "susmitadeybusiness@gmail.com",
      reply_to: email,
      subject: `Portfolio Inquiry from ${name}`,
      text: emailContent,
    });

    if (response.error) {
      console.error("Error sending email:", response.error);
      return NextResponse.json(
        { error: "Failed to send email. Please try again later." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("Error handling contact request:", error);
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
