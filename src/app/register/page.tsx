"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const res = await fetch("/api/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });

  const data = await res.json();

  if (res.ok) {
    toast.success(data.message || "Cadastro enviado! Aguarde aprovação do administrador.");
    setName("");
    setEmail("");
    setPassword("");
    router.push("/"); // volta para login
  } else {
    toast.error(data.message || "Erro ao registrar");
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
      <form
        onSubmit={handleSubmit}
        className="bg-card text-card-foreground shadow-lg rounded-xl p-8 w-96 space-y-4"
      >
        <h1 className="text-2xl font-bold text-center">Registro</h1>

        <input
          type="text"
          placeholder="Nome"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded bg-input text-foreground placeholder-muted-foreground"
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border rounded bg-input text-foreground placeholder-muted-foreground"
          required
        />

        <input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 border rounded bg-input text-foreground placeholder-muted-foreground"
          required
        />

        <button
          type="submit"
          className="w-full bg-primary text-primary-foreground py-2 rounded hover:opacity-90 transition"
        >
          Registrar
        </button>

        <p className="text-sm text-center mt-4">
          Já tem conta?{" "}
          <a
            href="/"
            className="text-primary hover:underline"
          >
            Faça login
          </a>
        </p>
      </form>
    </div>
  );
}
