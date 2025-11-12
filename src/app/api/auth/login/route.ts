import { NextRequest, NextResponse } from "next/server";

// Mock de autenticação - Em produção, isso seria integrado com um sistema real
const MOCK_USERS = [
  {
    email: "admin@tcm.rj.gov.br",
    password: "admin123",
    name: "Administrador",
  },
  {
    email: "user@tcm.rj.gov.br",
    password: "user123",
    name: "Usuário",
  },
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email e senha são obrigatórios" },
        { status: 400 }
      );
    }

    const user = MOCK_USERS.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      return NextResponse.json(
        { error: "Credenciais inválidas" },
        { status: 401 }
      );
    }

    // Simular JWT token (em produção, usar biblioteca como jose ou jsonwebtoken)
    const token = Buffer.from(
      JSON.stringify({ email: user.email, name: user.name, iat: Date.now() })
    ).toString("base64");

    // Simular delay de rede
    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json({
      token,
      user: {
        email: user.email,
        name: user.name,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Erro ao realizar login", details: error },
      { status: 500 }
    );
  }
}

