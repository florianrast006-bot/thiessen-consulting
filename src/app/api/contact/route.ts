import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  organization?: string;
  email?: string;
  projectType?: string;
  projectLocation?: string;
  timeline?: string;
  message?: string;
  privacy?: string;
  locale?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let data: ContactPayload;

  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_payload" }, { status: 400 });
  }

  if (!data.name?.trim() || !data.email?.trim() || !data.message?.trim() || !data.privacy) {
    return NextResponse.json({ error: "missing_fields" }, { status: 400 });
  }

  if (!EMAIL_PATTERN.test(data.email.trim())) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }

  return NextResponse.json(
    {
      error: "mail_transport_not_configured",
      message: "The public contact form uses a mailto fallback until a transactional mail provider is configured.",
    },
    { status: 501 }
  );
}
