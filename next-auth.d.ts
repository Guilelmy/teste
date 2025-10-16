import NextAuth from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name: string;
      email: string;
      role: string;     // adiciona role
      status: string;   // adiciona status
    };
  }

  interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    status: string;
  }
}
