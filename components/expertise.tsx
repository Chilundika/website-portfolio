import { Card } from "@/components/ui/card"
import { Code, Palette, FolderKanban } from "lucide-react"

const expertiseAreas = [
  {
    icon: Code,
    title: "Web Developer",
    description:
      "Web developing is amongst our strongest service expertise. We provide development for both static and interactive websites.",
  },
  {
    icon: Palette,
    title: "Graphics Designs",
    description:
      "Graphics designing is a part of our daily lives and a way of living for us. We are proud designers and creative to our core.",
  },
  {
    icon: FolderKanban,
    title: "Project Management",
    description:
      "Project management is amongst our core expertise. We have learnt how to use our team skills to manage and deliver projects on a timely basis.",
  },
]

export function Expertise() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">Expertise</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Core competencies that drive exceptional results
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {expertiseAreas.map((area, index) => {
            const Icon = area.icon
            return (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{area.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{area.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
