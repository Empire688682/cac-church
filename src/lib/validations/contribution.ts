import { z } from "zod";

export const contributionSchema = z.object({
  type: z.enum(["navy", "tithe", "offering", "building_fund", "special"]),
  amount: z.number().positive("Amount must be greater than zero"),
  month: z.string().regex(/^\d{4}-\d{2}$/, "Format: YYYY-MM"),
  note: z.string().optional(),
});

export type ContributionInput = z.infer<typeof contributionSchema>;
