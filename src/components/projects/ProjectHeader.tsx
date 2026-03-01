import { Container } from "@/components/layout/Container"

export function ProjectHeader() {
  return (
    <section className="bg-muted/10 border-b">
      <Container className="py-24">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            My <span className="text-primary">Projects</span>
        </h1>
        <p className="mt-6 max-w-[600px] text-lg text-muted-foreground md:text-xl">
            A curated selection of my work in software development, showcasing complex problem solving and modern stack implementations.
        </p>
      </Container>
    </section>
  )
}
