import getTechnology from "@/data/server/getTechnologies";

export async function GET() {
  const technology = await getTechnology();
  return Response.json(technology);
}
