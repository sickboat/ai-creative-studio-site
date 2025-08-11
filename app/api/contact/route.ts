import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { rateLimit } from "@/lib/rateLimiter";

const Schema = z.object({
  company: z.string().min(1).max(120),
  name: z.string().min(1).max(120),
  email: z.string().email().max(200),
  website: z.string().optional(),
  message: z.string().min(10).max(2000),
  company_website: z.string().optional() // honeypot
});

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.ip ||
    req.headers.get("x-real-ip") ||
    null;

  if (!rateLimit(ip)) {
    return NextResponse.json({ message: "Too many requests. Try again later." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ message: "Invalid JSON" }, { status: 400 });
  }

  const parsed = Schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid form data", issues: parsed.error.issues }, { status: 400 });
  }

  // honeypot
  if (parsed.data.company_website) {
    return NextResponse.json({ message: "Submission received." });
  }

  // In production: send email or push to CRM.
  // If SMTP env is configured, you could integrate nodemailer/resend here.
  // We no-op here for safety.
  console.log("Contact submission:", {
    ip,
    ...parsed.data,
  });

  return NextResponse.json({ message: "Thanks! We'll be in touch within 1 business day." });
}
