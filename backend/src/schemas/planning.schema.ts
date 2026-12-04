import { z } from "zod";

export const createPlanningSchema = z.object({
  title: z.string().trim().min(1).max(150),
  description: z.string().trim().min(1),
  category: z.enum(["home", "travel", "study", "personal", "family", "other"]),
  location: z.string().trim().min(1).max(150),
  targetDate: z.string(),
  estimatedBudget: z.number().finite().nonnegative().optional(),
});
