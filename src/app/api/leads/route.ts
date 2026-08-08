import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { withDb } from "@/lib/mongodb";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, phone, email, config, brochureRequested } = body;

    if (!name || !phone || !email || !config) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const lead = {
      name: String(name).trim(),
      phone: String(phone).trim(),
      email: String(email).trim(),
      config: String(config).trim(),
      brochureRequested: Boolean(brochureRequested),
      source: "website",
      status: "new",
      createdAt: new Date(),
    };

    await withDb((db) => db.collection("leads").insertOne(lead));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to save lead:", error);
    return NextResponse.json(
      { error: "Failed to save lead" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const leads = await withDb((db) =>
      db.collection("leads").find({}).sort({ createdAt: -1 }).toArray()
    );

    return NextResponse.json({ leads });
  } catch (error) {
    console.error("Failed to fetch leads:", error);
    return NextResponse.json(
      {
        error:
          "Database connection failed. Check MONGODB_URI in .env.local and restart the dev server.",
      },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    if (!(await isAdminAuthenticated())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { id, status } = body;

    const validStatuses = [
      "new",
      "contacted",
      "interested",
      "site_visit",
      "converted",
      "lost",
    ];
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    await withDb((db) =>
      db.collection("leads").updateOne(
        { _id: new ObjectId(id) },
        { $set: { status, updatedAt: new Date() } }
      )
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to update lead:", error);
    return NextResponse.json(
      { error: "Failed to update lead" },
      { status: 500 }
    );
  }
}
