import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import prisma from "@/lib/prisma";
import { logger } from "@/lib/logger";
import { adminRequiredResponse, requireAdmin } from "@/lib/requireAdmin";
import { UpdateTechnologySchema } from "@/lib/validations/portfolio";

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const session = await requireAdmin();
    if (!session) return adminRequiredResponse();

    const body = await request.json();
    const validationResult = UpdateTechnologySchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validationResult.error.flatten() },
        { status: 400 }
      );
    }

    const { name, order, items } = validationResult.data;

    const technology = await prisma.technology.update({
      where: { id },
      data: {
        ...(name !== undefined && { name }),
        ...(order !== undefined && { order }),
        ...(items && {
          items: {
            deleteMany: {},
            create: items.map((item: { name: string; url: string }, i: number) => ({
              ...item,
              order: i,
            })),
          },
        }),
      },
      include: { items: { orderBy: { order: "asc" } } },
    });

    revalidatePath("/");
    revalidatePath("/api/technology");

    return NextResponse.json(technology);
  } catch (error) {
    logger.error("Error updating technology:", error);
    if ((error as { code?: string })?.code === "P2025") {
      return NextResponse.json({ error: "Technology not found" }, { status: 404 });
    }
    return NextResponse.json({ error: "Failed to update technology" }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const session = await requireAdmin();
    if (!session) return adminRequiredResponse();

    await prisma.technology.delete({ where: { id } });

    revalidatePath("/");
    revalidatePath("/api/technology");

    return NextResponse.json({ message: "Technology deleted successfully" });
  } catch (error) {
    logger.error("Error deleting technology:", error);
    if ((error as { code?: string })?.code === "P2025") {
      return NextResponse.json({ error: "Technology not found" }, { status: 404 });
    }
    return NextResponse.json({ error: "Failed to delete technology" }, { status: 500 });
  }
}
