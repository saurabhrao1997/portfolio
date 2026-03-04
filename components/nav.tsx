"use client"

import { useEffect, useState } from "react"

const sections = [
  { id: "about", label: "ABOUT" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "skills", label: "SKILLS" },
]

export function Nav() {
  const [activeSection, setActiveSection] = useState("about")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: "-40% 0px -60% 0px" }
    )

    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <nav className="hidden lg:flex flex-col gap-3" aria-label="In-page navigation">
      {sections.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          className={`group flex items-center gap-3 text-xs font-semibold uppercase tracking-widest transition-all duration-300 ${
            activeSection === id
              ? "text-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <span
            className={`block h-px transition-all duration-300 ${
              activeSection === id
                ? "w-16 bg-foreground"
                : "w-8 bg-muted-foreground group-hover:w-16 group-hover:bg-foreground"
            }`}
          />
          {label}
        </a>
      ))}
    </nav>
  )
}
