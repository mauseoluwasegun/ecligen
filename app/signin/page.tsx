import Signin from "@/components/auth/signin";
import { convexAuthNextjsToken } from "@convex-dev/auth/nextjs/server";
import { redirect } from "next/navigation";

export default async function SigninPage() {
  try {
    const user = await convexAuthNextjsToken();
    if (user) redirect("/");
    return <Signin />;
  } catch (error) {
    // Check if it's a Next.js redirect error (these should be allowed to pass through)
    if (error && typeof error === 'object' && 'digest' in error && 
        typeof error.digest === 'string' && error.digest.includes('NEXT_REDIRECT')) {
      throw error;
    }
    
    // For other authentication errors, still show the signin page
    console.error("Authentication check error:", error);
    return <Signin />;
  }
}
