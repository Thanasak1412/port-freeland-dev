import { Container } from "@/components/layout/Container"

export default function AboutPage() {
  return (
    <Container className="py-12 md:py-24">
      <div className="max-w-2xl mx-auto space-y-8">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
          About Me
        </h1>
        <p className="text-xl text-muted-foreground">
          I am a passionate Full-Stack Engineer with over 5 years of experience in building digital products.
        </p>
        <div className="prose dark:prose-invert">
          <p>
            My journey started when I was ...
            {/* Add more content here */}
          </p>
        </div>
      </div>
    </Container>
  )
}
