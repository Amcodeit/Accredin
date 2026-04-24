import { NextResponse } from "next/server";

// In-memory store for leads (persists during server run, resets on restart)
// For production, you'd connect to a database like MongoDB, PostgreSQL, etc.
let leads = [];

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, company, phone, message } = body;

    // Validation
    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    const lead = {
      id: Date.now().toString(),
      name,
      email,
      company: company || "",
      phone: phone || "",
      message: message || "",
      createdAt: new Date().toISOString(),
    };

    leads.push(lead);

    return NextResponse.json(
      { success: true, message: "Lead captured successfully", lead },
      { status: 201 }
    );
  } catch (error) {
    console.error("Lead capture error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    return NextResponse.json({ leads, total: leads.length });
  } catch (error) {
    console.error("Lead retrieval error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
