import nodemailer from "nodemailer";
import { buildRegistrationEmail } from "./emailTemplate";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendRegistrationEmail({
  fullName,
  type,
  email,
  phone,
  organisation,
  data,
}: {
  fullName: string;
  type: string;
  email: string;
  phone: string;
  organisation: string | null;
  data: Record<string, string>;
}) {
  const html = buildRegistrationEmail({
    fullName,
    type,
    email,
    phone,
    organisation,
    data,
  });

  await transporter.sendMail({
    from: `"Fortham Exhibition" <${process.env.SMTP_USER}>`,
    to: email,
    subject:
      "🎉 Registration Confirmed — Fortham National Education & Book Exhibition 2026",
    html,
  });
}
