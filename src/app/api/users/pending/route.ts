import { NextResponse } from "next/server";
import { db } from "../../../lib/prisma";

export async function GET() {
  try {
    const pendingUsers = await db.user.findMany({
      where: { status: "PENDING" },
      select: {
        id: true,
        name: true,
        email: true,
        status: true,
      },
    });

    return NextResponse.json(pendingUsers);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao buscar usuários pendentes" },
      { status: 500 }
    );
  }
}
