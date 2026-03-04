import { Badge } from "@/components/ui/badge"

interface ExperienceItem {
  period: string
  title: string
  company: string
  description: string
  technologies: string[]
}

const experiences: ExperienceItem[] = [
  {
    period: "2022 \u2014 PRESENT",
    title: "Front-End Developer",
    company: "Current Company",
    description:
      "Build and maintain scalable, responsive user interfaces using React.js, Redux Toolkit, and Tailwind CSS. Follow component-based architecture to create reusable components with clean state management. Collaborate with backend teams to integrate REST APIs and optimize application performance.",
    technologies: [
      "React.js",
      "Redux Toolkit",
      "Tailwind CSS",
      "Next.js",
      "TypeScript",
      "REST APIs",
    ],
  },
  {
    period: "2021 \u2014 2022",
    title: "Junior Front-End Developer",
    company: "Previous Company",
    description:
      "Developed responsive web applications and contributed to feature development using React.js. Implemented Server Side Rendering and Static Site Generation with Next.js to improve SEO and page load performance. Worked with Node.js and Express.js to build REST APIs and handle authentication flows.",
    technologies: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "JavaScript",
      "CSS",
    ],
  },
  {
    period: "2020 \u2014 2021",
    title: "Web Developer Intern",
    company: "Startup",
    description:
      "Contributed to building front-end features for web applications. Gained experience deploying applications on AWS using AWS Amplify and setting up CI/CD pipelines. Focused on writing clean, maintainable code while learning modern development workflows and Git best practices.",
    technologies: [
      "JavaScript",
      "React.js",
      "AWS Amplify",
      "Git",
      "HTML/CSS",
    ],
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-foreground mb-8 lg:hidden">
        Experience
      </h2>
      <div className="flex flex-col gap-2">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="group relative rounded-lg p-5 transition-all duration-300 hover:bg-secondary/60"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
              <p className="shrink-0 text-xs font-semibold uppercase tracking-wider text-muted-foreground pt-1 sm:w-32">
                {exp.period}
              </p>
              <div className="flex flex-col gap-2">
                <h3 className="text-foreground font-medium leading-snug">
                  {exp.title}{" "}
                  <span className="text-primary">&middot; {exp.company}</span>
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {exp.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="bg-primary/10 text-primary border-0 font-medium text-xs px-3 py-1"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
