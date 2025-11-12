import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { token } = body;

    if (!token) {
      return NextResponse.json(
        { error: "Token não fornecido" },
        { status: 401 }
      );
    }

    try {
      // Decodificar token mock (em produção, validar com biblioteca apropriada)
      const decoded = JSON.parse(
        Buffer.from(token, "base64").toString("utf-8")
      );

      // Simular delay de rede
      await new Promise((resolve) => setTimeout(resolve, 200));

      return NextResponse.json({
        valid: true,
        user: {
          email: decoded.email,
          name: decoded.name,
        },
      });
    } catch (error) {
      return NextResponse.json(
        { error: "Token inválido", details: error },
        { status: 401 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { error: "Erro ao verificar token", details: error },
      { status: 500 }
    );
  }
}

