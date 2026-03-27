export async function PUT(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();

    const title = body.title?.trim();
    const description = body.description?.trim();
    const budget =
      body.budget !== undefined ? Number(body.budget) : undefined;
    const deadline =
      body.deadline !== undefined ? new Date(body.deadline) : undefined;
    const imageUrl =
      body.imageUrl !== undefined
        ? body.imageUrl?.trim() || null
        : undefined;
    const status =
      body.status !== undefined ? body.status : undefined;

    // récupérer le projet
    const project = await prisma.project.findUnique({
      where: { id },
    });

    if (!project) {
      return NextResponse.json(
        { message: "Projet introuvable." },
        { status: 404 }
      );
    }

    //  récupérer le user qui fait la requête
    const user = await prisma.user.findUnique({
      where: { id: body.userId },
    });

    //  vérification complète
    if (!user || user.role !== "CLIENT" || user.id !== project.userId) {
      return NextResponse.json(
        { message: "Non autorisé." },
        { status: 403 }
      );
    }

    const updated = await prisma.project.update({
      where: { id },
      data: {
        ...(title !== undefined ? { title } : {}),
        ...(description !== undefined ? { description } : {}),
        ...(budget !== undefined && !Number.isNaN(budget)
          ? { budget }
          : {}),
        ...(deadline !== undefined ? { deadline } : {}),
        ...(imageUrl !== undefined ? { imageUrl } : {}),
        ...(status !== undefined ? { status } : {}),
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json(
      { message: "Erreur serveur lors de la mise à jour du projet." },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = params;
    const body = await request.json();

    const project = await prisma.project.findUnique({
      where: { id },
    });

    if (!project) {
      return NextResponse.json(
        { message: "Projet introuvable." },
        { status: 404 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: body.userId },
    });

    //  vérification complète
    if (!user || user.role !== "CLIENT" || user.id !== project.userId) {
      return NextResponse.json(
        { message: "Non autorisé." },
        { status: 403 }
      );
    }

    await prisma.project.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Projet supprimé." });
  } catch (error) {
    return NextResponse.json(
      { message: "Erreur serveur lors de la suppression du projet." },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function GET(request, { params }) {
  try {
    // params peut être une promise dans App Router
    const resolvedParams = await params; 
    const id = resolvedParams.id;

    if (!id) {
      return NextResponse.json(
        { message: "ID du projet manquant." },
        { status: 400 }
      );
    }

    const project = await prisma.project.findUnique({
      where: { id },
      include: { user: true },
    });

    if (!project) {
      return NextResponse.json(
        { message: "Projet introuvable." },
        { status: 404 }
      );
    }

    return NextResponse.json(project);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Erreur serveur lors de la récupération du projet." },
      { status: 500 }
    );
  }
}