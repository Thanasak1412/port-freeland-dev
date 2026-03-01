"use client"

import {  useTransition } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { contactFormSchema, ContactFormValues } from "@/lib/validations/contact"
import { submitContact } from "@/app/(site)/contact/actions"
import { useLanguage } from "@/lib/i18n"
import { content } from "@/content/site"

export function ContactForm() {
    const { language } = useLanguage()
    const t = content[language].contact.form
    const [isPending, startTransition] = useTransition()

    const form = useForm<ContactFormValues>({
        resolver: zodResolver(contactFormSchema),
        defaultValues: {
            name: "",
            email: "",
            message: "",
            website: "", // Honeypot
        },
    })

    function onSubmit(data: ContactFormValues) {
        startTransition(async () => {
            const formData = new FormData()
            formData.append("name", data.name)
            formData.append("email", data.email)
            formData.append("message", data.message)
            if (data.website) formData.append("website", data.website)

            try {
                const result = await submitContact({}, formData)
                
                if (result.errors) {
                    // Start manually setting errors if key exists in form
                    Object.keys(result.errors).forEach((key) => {
                        const message = result.errors![key as keyof ContactFormValues]?.[0]
                        if (message) {
                            form.setError(key as keyof ContactFormValues, { message })
                        }
                    })
                    toast.error("Please fix the errors in the form.")
                    return
                }

                if (result.success) {
                    toast.success(result.message)
                    form.reset()
                } else {
                    toast.error(result.message || "Something went wrong. Please try again.")
                }
            } catch (error) {
                console.error("Error submitting contact form:", error)
                
                toast.error("Something went wrong. Please try again.")
            }
        })
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>{t.name}</FormLabel>
                            <FormControl>
                                <Input placeholder={t.namePlaceholder} {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>{t.email}</FormLabel>
                            <FormControl>
                                <Input placeholder={t.emailPlaceholder} type="email" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                
                <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>{t.message}</FormLabel>
                            <FormControl>
                                <Textarea 
                                    placeholder={t.messagePlaceholder} 
                                    className="resize-none min-h-30" 
                                    {...field} 
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Honeypot field - hidden from users */}
                <div aria-hidden="true" className="opacity-0 absolute -z-10 w-0 h-0 overflow-hidden">
                    <FormField
                        control={form.control}
                        name="website"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Website</FormLabel>
                                <FormControl>
                                    <Input autoComplete="off" tabIndex={-1} {...field} />
                                </FormControl>
                            </FormItem>
                        )}
                    />
                </div>

                <Button type="submit" className="w-full" disabled={isPending}>
                    {isPending ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Sending...
                        </>
                    ) : (
                        t.submit
                    )}
                </Button>
            </form>
        </Form>
    )
}
