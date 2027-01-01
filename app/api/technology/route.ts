import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import getTechnology from "@/data/server/getTechnologies";
import prisma from "@/lib/prisma";
import { logger } from "@/lib/logger";
import { adminRequiredResponse, requireAdmin } from "@/lib/requireAdmin";
import { CreateTechnologySchema } from "@/lib/validations/portfolio";

export async function GET() {
  const technology = await getTechnology();
  return Response.json(technology);
}

export async function POST(request: Request) {
  try {
    const session = await requireAdmin();
    if (!session) return adminRequiredResponse();

    const body = await request.json();
    const validationResult = CreateTechnologySchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validationResult.error.flatten() },
        { status: 400 }
      );
    }

    const { name, order, items = [] } = validationResult.data;

    const technology = await prisma.technology.create({
      data: {
        name,
        order: order ?? 0,
        items: {
          create: items.map((item: { name: string; url: string }, i: number) => ({
            name: item.name,
            url: item.url,
            order: i,
          })),
        },
      },
      include: { items: { orderBy: { order: "asc" } } },
    });

    revalidatePath("/");
    revalidatePath("/api/technology");

    return NextResponse.json(technology, { status: 201 });
  } catch (error) {
    logger.error("Error creating technology:", error);
    return NextResponse.json({ error: "Failed to create technology" }, { status: 500 });
  }
}
