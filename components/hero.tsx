import { Mail, Phone, MapPin, Linkedin, Facebook } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-primary-foreground pt-20">
      <div className="absolute inset-0 bg-[url('/abstract-tech-pattern.png')] opacity-5 bg-cover bg-center" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl text-balance">
                Chipo Chilundika
              </h1>
              <p className="text-xl sm:text-2xl text-primary-foreground/90 font-medium">
                Web Developer, Graphics Designer & IT Technical Support
              </p>
            </div>
            <p className="text-lg text-primary-foreground/80 leading-relaxed max-w-2xl">
              Crafting digital experiences through innovative web development and compelling graphics design.
              Specializing in creating solutions that drive business growth and nationwide development.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" variant="secondary" asChild>
                <a href="#contact">Get In Touch</a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
                asChild
              >
                <a href="#experience">View Work</a>
              </Button>
            </div>
          </div>
          <Card className="p-8 bg-card/95 backdrop-blur-sm">
            <div className="aspect-square relative mb-6 overflow-hidden rounded-lg">
              <img src="/images/profile.avif" alt="Chipo Chilundika" className="object-cover w-full h-full" />
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Phone</p>
                  <p className="text-foreground">+260 772 302 337 / 958 066 752</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Email</p>
                  <a
                    href="mailto:dezignbluprint.tech@gmail.com"
                    className="text-foreground hover:text-primary transition-colors"
                  >
                    dezignbluprint.tech@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Address</p>
                  <p className="text-foreground">Lusaka, Zambia</p>
                </div>
              </div>
              <div className="pt-4 flex gap-3">
                <Button size="icon" variant="outline" asChild>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <Linkedin className="h-5 w-5" />
                  </a>
                </Button>
                <Button size="icon" variant="outline" asChild>
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                    <Facebook className="h-5 w-5" />
                  </a>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
