import Image from "next/image"
import { Nav } from "@/components/nav"
import { SocialLinks } from "@/components/social-links"
import { AboutSection } from "@/components/about-section"
import { ExperienceSection } from "@/components/experience-section"
import { SkillsSection } from "@/components/skills-section"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Spotlight cursor glow effect */}
      <div className="mx-auto max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-16">
          {/* Left Column - Sticky Header */}
          <header className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-1/2 lg:max-w-md lg:flex-col lg:justify-between lg:py-24">
            <div className="flex flex-col gap-6">
              <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-primary/30">
                <Image
                  src="/images/profile.jpeg"
                  alt="Saurabh Warhade - React Developer"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
              <div>
                <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
                  Saurabh Warhade
                </h1>
                <h2 className="mt-3 text-lg font-medium tracking-tight text-foreground sm:text-xl">
                  @auditflo React Developer
                </h2>
                <p className="mt-4 max-w-sm text-sm text-muted-foreground leading-relaxed">
                  {'React.js | TypeScript | JavaScript | Tailwind CSS | Next.js | Node.js | Express.js | MongoDB | CSS3 | AWS | CI/CD | GitHub'}
                </p>
              </div>
              <div className="mt-8">
                <Nav />
              </div>
            </div>
            <div className="mt-8 lg:mt-0">
              <SocialLinks />
            </div>
          </header>

          {/* Right Column - Scrollable Content */}
          <main className="pt-24 lg:w-1/2 lg:py-24">
            <div className="flex flex-col gap-24">
              <AboutSection />
              <ExperienceSection />
              <SkillsSection />
            </div>

            {/* Footer */}
            <footer className="mt-24 pb-16 text-sm text-muted-foreground leading-relaxed">
              <p>
                Built with{" "}
                <a
                  href="https://nextjs.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground hover:text-primary transition-colors"
                >
                  Next.js
                </a>{" "}
                and{" "}
                <a
                  href="https://tailwindcss.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground hover:text-primary transition-colors"
                >
                  Tailwind CSS
                </a>
                . Deployed on{" "}
                <a
                  href="https://vercel.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-foreground hover:text-primary transition-colors"
                >
                  Vercel
                </a>
                .
              </p>
            </footer>
          </main>
        </div>
      </div>
    </div>
  )
}
