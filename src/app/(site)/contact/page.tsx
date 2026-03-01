import { Container } from "@/components/layout/Container"
import { ContactForm } from "@/components/contact/ContactForm"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, MapPin } from "lucide-react"

export default function ContactPage() {
  return (
    <Container className="py-12 md:py-24">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
        <div className="space-y-8">
            <div className="space-y-6">
                <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
                Get in Touch
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                Have a project in mind or just want to say hi? I&apos;d love to hear from you. Fill out the form and I&apos;ll get back to you as soon as possible.
                </p>
            </div>
            
            <div className="space-y-6">
                <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <Mail className="h-6 w-6" />
                    </div>
                    <div>
                        <h3 className="font-semibold">Email</h3>
                        <p className="text-muted-foreground">hello@example.com</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                     <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                        <h3 className="font-semibold">Location</h3>
                        <p className="text-muted-foreground">Remote / Available Worldwide</p>
                    </div>
                </div>
            </div>
        </div>

        <div>
            <Card className="border shadow-lg">
                <CardHeader>
                    <CardTitle>Send a Message</CardTitle>
                    <CardDescription>
                        I usually respond within 24 hours.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <ContactForm />
                </CardContent>
            </Card>
        </div>
      </div>
    </Container>
  )
}
