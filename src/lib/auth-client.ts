"use client";
import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields } from "better-auth/client/plugins";

// Auth requests go through the client domain (/api/auth/* rewrite -> server),
// keeping session cookies first-party.
export const authClient = createAuthClient({
  baseURL: typeof window !== "undefined" ? window.location.origin : process.env.NEXT_PUBLIC_SITE_URL,
  plugins: [inferAdditionalFields({ user: { role: { type: "string", required: false } } })],
});
export const { signIn, signUp, signOut, useSession } = authClient;
