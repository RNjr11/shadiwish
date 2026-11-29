import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

// NextAuth type augmentation
declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      coupleProfile?: {
        id: string;
        slug: string;
        partner1Name: string;
        partner2Name: string;
        theme: string;
      } | null;
    };
  }
}

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
