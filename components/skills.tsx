import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const skillCategories = [
  {
    category: "Web Development",
    skills: [
      "CMS Website Development & Design",
      "JavaScript Programming",
      "HTML Markup Language",
      "CSS (Cascading Style Sheet)",
      "Java Programming",
    ],
  },
  {
    category: "Design & Creative",
    skills: ["Graphics Designing", "Social Media Page Management", "Project Management"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-muted/30">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">Skills</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Technical expertise and professional capabilities
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <Card key={index} className="p-6">
              <h3 className="text-xl font-semibold text-foreground mb-4">{category.category}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge key={skillIndex} variant="secondary" className="text-sm py-2 px-4">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
