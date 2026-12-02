import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { env } from "cloudflare:workers";

// Early-access signup endpoint for the Start page form. Stores the submission
// first (SignupsStore Durable Object), then emails the owner; a duplicate email
// is answered ok with duplicate: true.
export const Route = createFileRoute("/api/signup")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "Enter a valid email address." }, { status: 400 });
        }
        const parsed = z.object({ email: z.email().max(200) }).safeParse(body);
        if (!parsed.success) {
          return Response.json({ error: "Enter a valid email address." }, { status: 400 });
        }
        const email = parsed.data.email.trim().toLowerCase();
        const stub = env.SIGNUPS.get(env.SIGNUPS.idFromName("signups"));
        const result = await stub.submit(email);
        return Response.json({ ok: true, duplicate: result.duplicate });
      },
    },
  },
});
