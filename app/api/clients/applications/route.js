import { prisma } from "@/app/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ message: "Non autorisé" }, { status: 401 });
    }

    // récupérer toutes les candidatures liées aux projets du client
    const applications = await prisma.application.findMany({
      where: {
        project: {
          userId: session.user.id, // 🔥 IMPORTANT
        },
      },
      include: {
        user: true,     // freelancer
        project: true,  // projet
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(applications);
  } catch (error) {
    return NextResponse.json(
      { message: "Erreur serveur lors de la récupération des candidatures." },
      { status: 500 }
    );
  }
}