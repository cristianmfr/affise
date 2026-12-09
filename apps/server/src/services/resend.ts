import { Resend } from "resend";

import { env } from "@/common/env";

const resend = new Resend(env.RESEND_API_KEY);

export { resend };
