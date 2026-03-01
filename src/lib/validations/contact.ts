import { z } from "zod"

export const contactFormSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters.",
  }),
  // Optional honeypot field
  website: z.string().optional(),
})

export type ContactFormValues = z.infer<typeof contactFormSchema>
