"use client";

import { useEffect, useState } from "react";

export default function PendingUsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPendingUsers() {
      try {
        const res = await fetch("/api/users/pending");
        const data = await res.json();
        setUsers(data);
      } catch (error) {
        console.error("Erro ao carregar usuários pendentes", error);
      } finally {
        setLoading(false);
      }
    }

    fetchPendingUsers();
  }, []);

  const updateUserStatus = async (id: number, status: "APPROVED" | "DENIED") => {
    try {
      const res = await fetch(`/api/users/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      if (!res.ok) {
        throw new Error("Falha ao atualizar status do usuário");
      }

      // Atualiza o estado local
      setUsers((prev) =>
        prev.map((user) =>
          user.id === id ? { ...user, status } : user
        )
      );
    } catch (error) {
      console.error(error);
      alert("Não foi possível atualizar o status do usuário.");
    }
  };

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen text-white bg-gray-900">
        Carregando usuários...
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-3xl mb-6 text-center">Usuários Pendentes</h1>

      {users.length === 0 ? (
        <p className="text-center text-gray-400">Nenhum usuário pendente.</p>
      ) : (
        <table className="w-full border border-gray-700 rounded">
          <thead>
            <tr className="bg-gray-800 text-left">
              <th className="p-3">ID</th>
              <th className="p-3">Nome</th>
              <th className="p-3">Email</th>
              <th className="p-3">Status</th>
              <th className="p-3">Ações</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-t border-gray-700 hover:bg-gray-800 transition"
              >
                <td className="p-3">{user.id}</td>
                <td className="p-3">{user.name}</td>
                <td className="p-3">{user.email}</td>
                <td
                  className={`p-3 ${
                    user.status === "PENDING"
                      ? "text-yellow-400"
                      : user.status === "APPROVED"
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {user.status}
                </td>
                <td className="p-3 space-x-2">
                  {user.status === "PENDING" && (
                    <>
                      <button
                        onClick={() => updateUserStatus(user.id, "APPROVED")}
                        className="px-3 py-1 bg-green-600 rounded hover:bg-green-500"
                      >
                        Aprovar
                      </button>
                      <button
                        onClick={() => updateUserStatus(user.id, "DENIED")}
                        className="px-3 py-1 bg-red-600 rounded hover:bg-red-500"
                      >
                        Negar
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
