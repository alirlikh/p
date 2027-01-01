import { NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import getSiteSeo from "@/data/server/getSiteSeo";
import prisma from "@/lib/prisma";
import { logger } from "@/lib/logger";
import { adminRequiredResponse, requireAdmin } from "@/lib/requireAdmin";
import { SiteSeoSchema } from "@/lib/validations/portfolio";

export async function GET() {
  const seo = await getSiteSeo();
  return Response.json(seo);
}

export async function PUT(request: Request) {
  try {
    const session = await requireAdmin();
    if (!session) return adminRequiredResponse();

    const body = await request.json();
    const validationResult = SiteSeoSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validationResult.error.flatten() },
        { status: 400 }
      );
    }

    const { title, description, descriptionFa, keywords } = validationResult.data;
    const data = { title: title?.trim() || null, description, descriptionFa, keywords };

    const seo = await prisma.siteSeo.upsert({
      where: { id: 1 },
      update: data,
      create: { id: 1, ...data },
    });

    revalidateTag("site-seo", "max");
    revalidatePath("/", "layout");

    return NextResponse.json(seo);
  } catch (error) {
    logger.error("Error updating site SEO:", error);
    return NextResponse.json({ error: "Failed to update site SEO" }, { status: 500 });
  }
}
