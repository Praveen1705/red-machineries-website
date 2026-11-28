import { NextResponse } from "next/server";
import { Resend } from "resend";

interface ContactPayload {
  name?: string;
  phone?: string;
  email?: string;
  product?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = (body.name || "").trim();
    const phone = (body.phone || "").trim();
    const email = (body.email || "").trim();
    const product = (body.product || "").trim();
    const message = (body.message || "").trim();

    if (!name || !phone || !email || !message) {
      return NextResponse.json(
        { error: "Please complete your name, phone number, email address, and message." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL;

    // Live Resend email delivery when configured in production
    if (resendApiKey && receiverEmail) {
      const resend = new Resend(resendApiKey);
      const { error } = await resend.emails.send({
        from: "Red Machineries Website <onboarding@resend.dev>",
        to: [receiverEmail],
        replyTo: email,
        subject: product
          ? `New Machine Enquiry: ${product} — ${name}`
          : `New Website Enquiry from ${name}`,
        text: [
          `Name: ${name}`,
          `Phone: ${phone}`,
          `Email: ${email}`,
          product ? `Machine / Service: ${product}` : null,
          "",
          "Message:",
          message,
        ]
          .filter(Boolean)
          .join("\n"),
      });

      if (error) {
        return NextResponse.json(
          { error: "Failed to deliver email via Resend. Please try again shortly." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        success: true,
        mode: "live",
        message: "Thank you! Your enquiry has been sent to our engineering team.",
      });
    }

    // Safe local testing mode when RESEND_API_KEY is not yet configured
    console.info("[Red Machineries Contact Form - Local Test Mode]", {
      name,
      phone,
      email,
      product: product || "General Enquiry",
      message,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      mode: "test",
      message:
        "Enquiry validated and logged in local test mode! Add RESEND_API_KEY and CONTACT_RECEIVER_EMAIL in .env.local when ready for live inbox delivery.",
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please check your input and try again." },
      { status: 400 }
    );
  }
}
