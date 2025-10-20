import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">Get In Touch</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Let&apos;s discuss how we can work together to bring your vision to life
          </p>
        </div>
        <Card className="p-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Email</h3>
                  <a
                    href="mailto:dezignbluprint.tech@gmail.com"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    dezignbluprint.tech@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                  <p className="text-muted-foreground">+260 772 302 337</p>
                  <p className="text-muted-foreground">+260 958 066 752</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Location</h3>
                  <p className="text-muted-foreground">Lusaka, Zambia</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Whether you need a new website, graphics design, or IT support, I&apos;m here to help. Let&apos;s create
                something amazing together.
              </p>
              <Button size="lg" className="w-full" asChild>
                <a href="mailto:dezignbluprint.tech@gmail.com">Send a Message</a>
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
