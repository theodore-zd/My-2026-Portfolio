import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getTechIcon } from "@/lib/tech-icons"

interface AboutCardProps {
  title?: string
  subtitle?: string
  description?: string
  technologies?: string[]
  githubUrl?: string
  email?: string
}

export default function AboutCard({
  title = "Theodore Zurek-Dunne",
  subtitle = "Full-Stack Developer",
  description = "I love building high-performance, data-driven solutions, tinkering to optimize backend systems, designing seamless user interfaces, and delivering scalable applications that elevate functionality and speed.",
  technologies = [
    "TypeScript",
    "Go",
    "Python",
    "React",
    "Next.js",
    "PostgreSQL",
  ],
  githubUrl = "https://github.com/TheSodaPopPanda",
  email = "hello@zurekcreative.com",
}: AboutCardProps) {
  return (
    <Card className="terminal-card rounded-lg p-6">
      <CardHeader className="p-0">
        <div className="mb-1 flex items-center gap-2">
          <span className="text-xs text-primary/70">~/about/</span>
          <CardTitle className="text-lg">{title}</CardTitle>
        </div>
        <CardDescription className="font-mono text-sm text-primary">
          {subtitle}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6 p-0 pt-4">
        <p className="text-sm leading-relaxed whitespace-pre-line text-muted-foreground">
          {description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {technologies.map((tech) => {
            const icon = getTechIcon(tech)
            return (
              <Badge key={tech} variant="secondary" className="gap-1 text-xs">
                {icon && (
                  <svg
                    role="img"
                    viewBox="0 0 24 24"
                    className="size-3 fill-muted-foreground"
                  >
                    <path d={icon.path} />
                  </svg>
                )}
                {tech}
              </Badge>
            )
          })}
        </div>

        <div className="flex gap-3">
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="terminal-card inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-xs font-medium transition-all hover:text-primary"
          >
            <svg className="size-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            GitHub
          </a>
          <a
            href={`mailto:${email}`}
            className="terminal-card inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-xs font-medium transition-all hover:text-primary"
          >
            <svg
              className="size-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            Email
          </a>
        </div>
      </CardContent>
    </Card>
  )
}
