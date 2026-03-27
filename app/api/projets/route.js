/*
Route Handler pour /api/projects

GET  : récupérer tous les projets
POST : créer un projet

On utilise Prisma + NextResponse
*/

import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/lib/auth"; 


function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}


export async function GET(request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json({ message: "Non autorisé" }, { status: 401 });
    }

    const userId = session.user.id;
    const role = session.user.role;

    let projects;

    if (role === "CLIENT") {
      // Client : récupérer uniquement ses projets
      projects = await prisma.project.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
      });
    } else if (role === "FREELANCER") {
      // Freelancer : récupérer tous les projets
      projects = await prisma.project.findMany({
        orderBy: { createdAt: "desc" },
      });
    } else {
      return NextResponse.json(
        { message: "Rôle non autorisé" },
        { status: 403 }
      );
    }

    return NextResponse.json(projects);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Erreur serveur lors de la récupération des projets" },
      { status: 500 }
    );
  }
}


export async function POST(request) {
  try {
    // Récupérer la session de l'utilisateur connecté
    const session = await getServerSession(authOptions);

    if (!session) {
      return NextResponse.json(
        { message: "Vous devez être connecté pour créer un projet." },
        { status: 401 }
      );
    }

    // Récupérer l'utilisateur dans la base de données
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user || user.role !== "CLIENT") {
      return NextResponse.json(
        { message: "Seuls les clients peuvent créer un projet." },
        { status: 403 }
      );
    }

    // Récupérer les données du formulaire
    const body = await request.json();
    const title = body.title?.trim();
    const description = body.description?.trim();
    const budget = body.budget ? Number(body.budget) : null;
    const deadline = body.deadline ? new Date(body.deadline) : null;
    const imageUrl = body.imageUrl?.trim() || null;

    if (!title || !description) {
      return NextResponse.json(
        { message: "Champs obligatoires : title, description." },
        { status: 400 }
      );
    }

    // Création du projet
    const createdProject = await prisma.project.create({
      data: {
        title,
        description,
        budget,
        deadline,
        imageUrl,
        userId: user.id, // on utilise l'utilisateur connecté
      },
    });

    return NextResponse.json(createdProject, { status: 201 });

  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Erreur serveur lors de la création du projet." },
      { status: 500 }
    );
  }
}