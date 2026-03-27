import { prisma } from "@/app/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import { NextResponse } from "next/server";

export async function PATCH(request, context) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ message: "Non autorisé" }, { status: 401 });
    }

    // ✅ IMPORTANT : await params
    const { id } = await context.params;

    const body = await request.json();
    const { status } = body;

    // validation
    if (!["ACCEPTED", "REJECTED"].includes(status)) {
      return NextResponse.json(
        { message: "Statut invalide" },
        { status: 400 }
      );
    }

    // ✅ récupérer la candidature
    const application = await prisma.application.findUnique({
      where: { id },
      include: { project: true },
    });

    if (!application) {
      return NextResponse.json(
        { message: "Candidature introuvable" },
        { status: 404 }
      );
    }

    // ✅ vérifier que le projet appartient au client connecté
    if (application.project.userId !== session.user.id) {
      return NextResponse.json(
        { message: "Non autorisé" },
        { status: 403 }
      );
    }

    // ✅ update statut
    const updated = await prisma.application.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json(updated);

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Erreur serveur" },
      { status: 500 }
    );
  }
}