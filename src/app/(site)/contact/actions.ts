"use server"

import { z } from "zod"
import { contactFormSchema } from "@/lib/validations/contact"

type ContactFormData = z.infer<typeof contactFormSchema>

interface ContactFormState {
  success?: boolean
  message?: string
  errors?: {
    [K in keyof ContactFormData]?: string[]
  }
}

export async function submitContact(prevState: ContactFormState, formData: FormData): Promise<ContactFormState> {
  const data = Object.fromEntries(formData.entries())

  // Validate form data
  const result = contactFormSchema.safeParse(data)

  if (!result.success) {
    return {
      success: false,
      message: "Please fix the errors below.",
      errors: result.error.flatten().fieldErrors,
    }
  }

  // Honeypot check
  if (data.website) {
    // If honey pot is filled, silently return success or error
    return {
      success: true,
      message: "Message received.",
    }
  }

  // Rate Limiting Placeholder
  // Example: Use Redis/KV to check IP address limits
  // if (tooManyRequests(ip)) return { success: false, message: "Too many requests" }

  // Simulate heavy lifting (e.g., sending email via Resend/SendGrid)
  await new Promise((resolve) => setTimeout(resolve, 1000))

  console.log("Contact form submission:", result.data)

  return {
    success: true,
    message: "Message sent successfully! I'll get back to you soon.",
  }
}
