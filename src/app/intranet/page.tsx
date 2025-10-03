"use client"

import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { useEffect } from "react"

const IntranetPage = () => {
  const router = useRouter()
  function sleep(ms: number | undefined) {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }

  useEffect(() => {
    async function handleRedirect() {
      await sleep(10000);
      toast.error("Acesso negado. Faça login para continuar.");
      router.push("/");
    }
    handleRedirect();
  }, [router]);

  return (
    <div>
      Acesso apenas logado.
    </div>
  )
}

export default IntranetPage
