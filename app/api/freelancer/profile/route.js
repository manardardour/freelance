import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ message: "Non autorisé" }, { status: 401 });
    }

    // Utiliser l'id de la session pour récupérer le user
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        githubUrl: true,
        linkedinUrl: true,
        portfolioUrl: true,
        role: true,
      },
    });

    if (!user) {
      return NextResponse.json({ message: "Utilisateur introuvable" }, { status: 404 });
    }

    return NextResponse.json(user, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Erreur serveur" }, { status: 500 });
  }
}


export async function PUT(request) {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ message: "Non autorisé" }, { status: 401 });
    }

    const body = await request.json();
    const { github, linkedin, portfolio } = body;

    const updatedUser = await prisma.user.update({
      where: { id: session.user.id },
      data: {
        githubUrl: github || null,
        linkedinUrl: linkedin || null,
        portfolioUrl: portfolio || null,
      },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        githubUrl: true,
        linkedinUrl: true,
        portfolioUrl: true,
      },
    });

    return NextResponse.json(updatedUser, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Erreur serveur" }, { status: 500 });
  }
}


export async function PATCH(request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ message: "Non autorisé" }, { status: 401 });
    }

    const body = await request.json();
    const { githubUrl, linkedinUrl, portfolioUrl } = body;

    const updatedUser = await prisma.user.update({
      where: { id: session.user.id },
      data: { githubUrl, linkedinUrl, portfolioUrl },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        githubUrl: true,
        linkedinUrl: true,
        portfolioUrl: true,
        role: true,
      },
    });

    return NextResponse.json(updatedUser, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Erreur serveur" }, { status: 500 });
  }
}