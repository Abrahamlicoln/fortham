import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendRegistrationEmail } from "@/lib/mailer";

const VALID_TYPES = [
  "visitor",
  "exhibitor",
  "school",
  "sponsor",
  "media",
  "volunteer",
  "speaker",
];

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const type = String(body.type ?? "").trim();
    const fullName = String(body.fullName ?? "").trim();
    const email = String(body.email ?? "")
      .trim()
      .toLowerCase();
    const phone = String(body.phone ?? "").trim();
    const organisation = body.organisation
      ? String(body.organisation).trim()
      : null;
    // everything else is stored as type-specific JSON
    const data = body.data ?? {};

    if (!VALID_TYPES.includes(type)) {
      return NextResponse.json(
        { error: "Invalid registration type." },
        { status: 400 },
      );
    }
    if (!fullName || !email || !phone) {
      return NextResponse.json(
        { error: "Name, email, and phone are required." },
        { status: 400 },
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 },
      );
    }

    await prisma.registration.create({
      data: {
        type,
        fullName,
        email,
        phone,
        organisation,
        data: JSON.stringify(data),
      },
    });

    // Fire-and-forget: send confirmation email without blocking the response
    sendRegistrationEmail({
      fullName,
      type,
      email,
      phone,
      organisation,
      data,
    }).catch((err) => {
      console.error("Failed to send registration email:", err);
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
