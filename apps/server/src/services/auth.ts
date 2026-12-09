import { createAuth } from "@affise/auth";

import { env } from "@/common/env";

import { db } from "./db";
import { redis } from "./redis";
import { resend } from "./resend";

async function onSendEmail(email: string, url: string) {
  await resend.emails.send({
    to: [email],
    from: `Onboarding <noreply@possua.com>`,
    subject: "Email Validation",
    html: `<p>URL: ${url}</p>`,
  });
}

const auth = createAuth({
  database: db,
  storage: redis,
  onSendEmail,
  env,
});

export { auth };
