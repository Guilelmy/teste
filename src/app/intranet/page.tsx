"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const { data: session } = useSession();
  const router = useRouter();

  if (!session) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white">
        <h1 className="text-3xl mb-4">Você não está logado.</h1>
        <button
          onClick={() => signIn()}
          className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Fazer login
        </button>
      </div>
    );
  }

  const handleSignOut = async () => {
    await signOut({ redirect: false });
    window.location.href = "/";
  };

  const handleAdminAction = () => {
    router.push("/admin/pending");
  };

  const userName = session.user?.name || "Usuário";
  const userRole = session.user?.role || "user";

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white text-center">
      <h1 className="text-4xl mb-2">Olá, {userName}</h1>
      <p className="text-gray-400 mb-6">Cargo: {userRole}</p>

      {userRole === "admin" && (
        <button
          onClick={handleAdminAction}
          className="bg-green-600 px-4 py-2 rounded hover:bg-green-700 transition mb-4"
        >
          Gerenciar usuários pendentes
        </button>
      )}

      <button
        onClick={handleSignOut}
        className="bg-red-600 px-4 py-2 rounded hover:bg-red-700 transition"
      >
        Sair
      </button>
    </div>
  );
}
