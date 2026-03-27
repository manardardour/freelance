import { prisma } from "@/app/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";

export async function GET(req, { params }) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return new Response(JSON.stringify({ error: "Non autorisé" }), { status: 401 });
  }

  try {
    const applications = await prisma.application.findMany({
      where: {
        projectId: params.id
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            githubUrl: true,
            linkedinUrl: true,
            portfolioUrl: true,
            image: true
          }
        },
        project: {
          select: {
            title: true
          }
        }
      },
      orderBy: { createdAt: "desc" }
    });

    return new Response(JSON.stringify(applications), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}