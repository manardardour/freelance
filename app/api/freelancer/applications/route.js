import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";

export async function POST(request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ message: "Non autorisé" }, { status: 401 });
    }

    const body = await request.json();
    const { projectId, message } = body;

    if (!projectId || !message) {
      return NextResponse.json({ message: "Données manquantes" }, { status: 400 });
    }

    // Vérifier si le freelancer a déjà postulé
    const existing = await prisma.application.findUnique({
      where: {
        userId_projectId: { userId: session.user.id, projectId },
      },
    });

    if (existing) {
      return NextResponse.json({ message: "Vous avez déjà postulé à ce projet" }, { status: 400 });
    }

    // Créer la candidature
    const application = await prisma.application.create({
      data: {
        message,
        userId: session.user.id,
        projectId,
      },
    });

    return NextResponse.json(application, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Erreur serveur" }, { status: 500 });
  }
}


export async function GET(req) {
  try {
    // Récupérer la session du user connecté
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return new Response(JSON.stringify({ message: "Non autorisé" }), {
        status: 401,
      });
    }

    // Récupérer toutes les candidatures du freelancer connecté
    const applications = await prisma.application.findMany({
      where: {
        userId: session.user.id,
      },
      include: {
        project: {
          select: {
            id: true,
            title: true,
            description: true,
            budget: true,
            deadline: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return new Response(JSON.stringify(applications), {
      status: 200,
    });
  } catch (error) {
    console.error("Erreur récupération applications:", error);
    return new Response(JSON.stringify({ message: "Erreur serveur" }), {
      status: 500,
    });
  }
}