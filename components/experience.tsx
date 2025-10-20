import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const experiences = [
  {
    period: "Oct 2022 - present day",
    title: "Chief web developer & graphics designer",
    company: "DEZIGN-BLUPRINT.ZM",
    description:
      "DeZign bluprint has been a major player in contributing to the growth of the few companies we previously contracted for, including some that we currently still contract for. Our services range from web design and development, graphics designing, Microsoft office packages, database design and management, and social media platform account creation and management. We are invested in the growth and development of companies as we believe it contributes to nationwide development.",
  },
  {
    period: "Sep 2022 - March 2024",
    title: "IT Manager, Senior Web developer and maintenance technician",
    company: "PARAS TECHNOLOGY LIMITED",
    description:
      "Install, calibrate, maintain and trouble shoot radiology, dental and medical equipment within our technical scope. I equally develop, update and implement their web content and graphics content.",
  },
  {
    period: "Jun 2022 - present day",
    title: "Graphics design specialist",
    company: "SKAII CONSULTANCY & GENERAL TRADING LTD",
    description:
      "I design and manage the graphical needs and requirements of the company. Anything involving graphics, social page management and advertisement, is my area of specialty under skaii consultancy.",
  },
  {
    period: "Feb 2022 - Dec 2022",
    title: "Graphics design & Ads manager",
    company: "KINSMAN TOURS & TRAVEL AGENTS",
    description:
      "The tours and travel agents company mostly contracted me to manage their graphic designs like company profiles, flyers, posters, business and ID cards, as well as manage their advertisements on social media platforms to lure potential clientele, which turned out to be successful as well.",
  },
  {
    period: "Nov 2021 - present day",
    title: "Information Technology Assistant",
    company: "KINSMAN ENTERPRISES LIMITED",
    description:
      "While at kinsman, I managed the installations, configurations and maintenance of computer hardware equipment, software, network systems, communication systems, printer and scanner systems. In addition to this, I designed, developed, implemented and updated the company websites as per request by contract.",
  },
  {
    period: "Feb 2018 - July 2018",
    title: "Package Handler",
    company: "WALTER GENIUS COURIER",
    description:
      "While at Walter Genius Courier, I worked as a package handler. During that time period, I would counter check the contents of the package before repacking and afterwards, deliver to the designated location as requested by my supervisor. Report taking would usually follow afterwards.",
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-24 bg-muted/30">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">Experience</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A journey through professional growth and technical excellence
          </p>
        </div>
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="md:w-48 flex-shrink-0">
                  <Badge variant="secondary" className="text-sm">
                    {exp.period}
                  </Badge>
                </div>
                <div className="flex-1 space-y-3">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-1">{exp.title}</h3>
                    <p className="text-primary font-medium">{exp.company}</p>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
