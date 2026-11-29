import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import FacebookProvider from "next-auth/providers/facebook";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "./prisma";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "jwt",
  },
  providers: [
    ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? [
          GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            allowDangerousEmailAccountLinking: true,
          }),
        ]
      : []),
    ...(process.env.FACEBOOK_CLIENT_ID && process.env.FACEBOOK_CLIENT_SECRET
      ? [
          FacebookProvider({
            clientId: process.env.FACEBOOK_CLIENT_ID,
            clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
            allowDangerousEmailAccountLinking: true,
          }),
        ]
      : []),
    // Credentials provider for instant sample testing (Rohan & Priya sample couple)
    CredentialsProvider({
      id: "demo-login",
      name: "Sample Couple Login",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "couple@example.com" },
      },
      async authorize(credentials) {
        const email = credentials?.email || "rohan.priya@shadiwish.in";

        const user = await prisma.user.findUnique({
          where: { email },
          include: { coupleProfile: true },
        });

        if (user) {
          return {
            id: user.id,
            name: user.name,
            email: user.email,
            image: user.image,
          };
        }

        // If not found in DB, return default sample
        const created = await prisma.user.create({
          data: {
            email: "rohan.priya@shadiwish.in",
            name: "Rohan & Priya",
            image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=400&q=80",
          },
        });

        return {
          id: created.id,
          name: created.name,
          email: created.email,
          image: created.image,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
      }
      if (trigger === "update" && session) {
        token = { ...token, ...session };
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.id) {
        session.user.id = token.id as string;

        const profile = await prisma.coupleProfile.findUnique({
          where: { userId: token.id as string },
          select: { id: true, slug: true, partner1Name: true, partner2Name: true, theme: true },
        });

        session.user.coupleProfile = profile;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
    // All users (both new and existing) navigate to /dashboard directly
  },
  secret: process.env.NEXTAUTH_SECRET || "shadiwish_super_secret_jwt_and_session_encryption_key_2026",
};
