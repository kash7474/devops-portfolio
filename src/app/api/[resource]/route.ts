import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

// One handler for all resources keeps the API small and easy to extend.
const models = {
  projects: prisma.project,
  skills: prisma.skill,
  certifications: prisma.certification,
} as const;

type Ctx = { params: Promise<{ resource: string }> };

async function getModel(ctx: Ctx) {
  const { resource } = await ctx.params;
  // Prisma delegates share the same CRUD shape; a loose type keeps this generic.
  return models[resource as keyof typeof models] as any;
}

export async function GET(_req: NextRequest, ctx: Ctx) {
  const model = await getModel(ctx);
  if (!model) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(await model.findMany({ orderBy: { id: "asc" } }));
}

export async function POST(req: NextRequest, ctx: Ctx) {
  if (req.headers.get("x-admin-token") !== process.env.ADMIN_TOKEN) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const model = await getModel(ctx);
  if (!model) return NextResponse.json({ error: "Not found" }, { status: 404 });
  try {
    return NextResponse.json(await model.create({ data: await req.json() }), { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid data" }, { status: 400 });
  }
}
