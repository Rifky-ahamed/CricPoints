import { NextResponse } from "next/server";
import { prisma } from "@repo/db";
import { z } from "zod";

const createTeamSchema = z.object({
  name: z.string().min(1, "Name is required"),
  logoUrl: z.string().url().optional().or(z.literal("")),
});

export async function GET() {
  try {
    const teams = await prisma.team.findMany({
      orderBy: { name: 'asc' }
    });
    return NextResponse.json({ data: teams, error: null });
  } catch (error) {
    return NextResponse.json({ data: null, error: "Failed to fetch teams" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = createTeamSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ data: null, error: result.error.issues }, { status: 400 });
    }

    const newTeam = await prisma.team.create({
      data: result.data,
    });

    return NextResponse.json({ data: newTeam, error: null }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ data: null, error: "Failed to create team" }, { status: 500 });
  }
}
