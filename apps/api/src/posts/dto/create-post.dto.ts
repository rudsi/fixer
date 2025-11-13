import { z } from "zod";

// Optional slot definition for each post
export const SlotSchema = z.object({
  startTime: z.string().datetime({ message: "Invalid start time format" }),
  endTime: z.string().datetime({ message: "Invalid end time format" }),
});

// Main post creation schema
export const CreatePostSchema = z.object({
  providerId: z.number().int().positive(),
  title: z.string().min(3, "Title must be at least 3 characters long"),
  description: z
    .string()
    .min(10, "Description must be at least 10 characters long"),
  hourlyRate: z.number().positive().min(1, "Hourly rate must be positive"),
  slots: z.array(SlotSchema).optional(),
});

export type CreatePostDto = z.infer<typeof CreatePostSchema>;
