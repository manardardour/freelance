import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "../../../lib/prisma";

export async function POST(request) {
  try {
    const body = await request.json();
    console.log("BODY RECEIVED:", body);
    const { name, email, password, role } = body;

    //  Vérification champs obligatoires
    if (!email || !password || !role) {
      return NextResponse.json(
        { message: "Email, mot de passe et rôle requis" },
        { status: 400 }
      );
    }

    //  Vérification rôle valide
    if (role !== "CLIENT" && role !== "FREELANCER") {
      return NextResponse.json(
        { message: "Rôle invalide" },
        { status: 400 }
      );
    }

    // ✅ Vérification format email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { message: "Format email invalide" },
        { status: 400 }
      );
    }

    // ✅ Vérification longueur mot de passe
    if (password.length < 6) {
      return NextResponse.json(
        { message: "Mot de passe minimum 6 caractères" },
        { status: 400 }
      );
    }

    // ✅ Vérifier si email existe déjà
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (existingUser) {
      return NextResponse.json(
        { message: "Email déjà utilisé" },
        { status: 400 }
      );
    }

    // ✅ Hash du mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ Création utilisateur
    const user = await prisma.user.create({
      data: {
        name: name?.trim() || null,
        email: email.toLowerCase(),
        password: hashedPassword,
        role: role, // CLIENT ou FREELANCER
      },
    });

    return NextResponse.json(
      {
        message: "Inscription réussie",
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Erreur register :", error);

    return NextResponse.json(
      { message: "Erreur serveur" },
      { status: 500 }
    );
  }
}