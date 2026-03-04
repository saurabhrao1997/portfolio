import { Badge } from "@/components/ui/badge"

interface SkillCategory {
  label: string
  skills: string[]
}

const skillCategories: SkillCategory[] = [
  {
    label: "Frontend",
    skills: [
      "React.js",
      "Next.js",
      "Redux Toolkit",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    label: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "Authentication"],
  },
  {
    label: "Cloud & DevOps",
    skills: ["AWS", "AWS Amplify", "CI/CD", "Vercel"],
  },
  {
    label: "Tools & Practices",
    skills: [
      "Git",
      "Performance Optimization",
      "Responsive Design",
      "Component Architecture",
      "Testing Libraries",
      "Agile/Scrum",
    ],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-foreground mb-8 lg:hidden">
        Skills
      </h2>
      <div className="flex flex-col gap-8">
        {skillCategories.map((category) => (
          <div key={category.label} className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-foreground tracking-wide">
              {category.label}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="bg-primary/10 text-primary border-0 font-medium text-xs px-3 py-1.5"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
