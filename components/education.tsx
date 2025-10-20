import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap } from "lucide-react"

const education = [
  {
    period: "Jul 2019 - Jul 2023",
    degree: "Bachelor's degree in Computer Science",
    institution: "CAVENDISH UNIVERSITY ZAMBIA",
    description:
      "I pursued a bachelors degree in Computer science while at Cavendish University Zambia. I successfully completed every stage of my studies with determination and perseverance.",
  },
  {
    period: "Jan 2011 - Nov 2015",
    degree: "Grade 12 O'Level Certificate",
    institution: "ST. PETER CANISIUS SECONDARY SCHOOL",
    description:
      "Attended secondary / high school level education and successfully completed my secondary level education.",
  },
  {
    period: "Jan 2003 - Nov 2010",
    degree: "Grade seven (7) Certificate",
    institution: "FAITHWOOD CHRISTIAN PRIMARY SCHOOL",
    description:
      "Attended kinder garden and primary school here. I successfully completed my primary level education at Faithwood Primary.",
  },
]

export function Education() {
  return (
    <section id="education" className="py-24 bg-background">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">Education</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Academic foundation and continuous learning</p>
        </div>
        <div className="space-y-8">
          {education.map((edu, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <GraduationCap className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div className="flex-1 space-y-3">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                    <h3 className="text-xl font-semibold text-foreground">{edu.degree}</h3>
                    <Badge variant="outline" className="w-fit">
                      {edu.period}
                    </Badge>
                  </div>
                  <p className="text-primary font-medium">{edu.institution}</p>
                  <p className="text-muted-foreground leading-relaxed">{edu.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
