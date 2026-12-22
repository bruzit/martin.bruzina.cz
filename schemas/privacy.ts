import { z } from "zod";

export const privacySchema = z.strictObject({
  title: z.string(),
  items: z.array(z.strictObject({ term: z.string(), text: z.string() })).min(1),
});

export type Privacy = z.infer<typeof privacySchema>;
