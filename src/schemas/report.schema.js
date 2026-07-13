import { z } from "zod";

const reportSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Name must be at least 3 characters.")
    .max(50, "Name cannot exceed 50 characters."),

  email: z.string().trim().email("Please provide a valid email address."),

  airline: z
    .string()
    .trim()
    .min(2, "Airline name must be at least 2 characters.")
    .max(50, "Airline name cannot exceed 50 characters."),

  flightNumber: z
    .string()
    .trim()
    .min(2, "Flight number looks too short.")
    .max(10, "Flight number cannot exceed 10 characters.")
    .regex(/^[A-Za-z0-9]+$/, "Flight number can only contain letters and numbers."),

  category: z.enum(["delay", "baggage", "service", "safety", "other"], {
    message: "Category must be one of: delay, baggage, service, safety, other.",
  }),

  rating: z.coerce
    .number()
    .int("Rating must be a whole number.")
    .min(1, "Rating must be at least 1.")
    .max(5, "Rating cannot exceed 5."),

  message: z
    .string()
    .trim()
    .min(20, "Message must contain at least 20 characters.")
    .max(500, "Message cannot exceed 500 characters."),
});

export default reportSchema;
