import { redirect } from "next/navigation";
import AuthClientPage from "./auth-client";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export default async function AuthPage() {
  const session = await auth.api.getSession({
        headers :await headers()
  });
  
  if(session){
    redirect('/dashboard')
  }

  return <AuthClientPage />;
}
