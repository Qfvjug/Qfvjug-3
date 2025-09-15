import { Button } from '@/components/ui/button'
import { 
  EnvelopeIcon,
  ChatBubbleLeftRightIcon,
  VideoCameraIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline'

export default function Contact() {
  const contactMethods = [
    {
      name: 'YouTube',
      description: 'Abonniere meinen Kanal und kommentiere unter den Videos',
      icon: VideoCameraIcon,
      link: 'https://youtube.com/@qfvjug',
      color: 'text-red-500'
    },
    {
      name: 'Discord',
      description: 'Tritt unserem Discord-Server bei für direkten Chat',
      icon: ChatBubbleLeftRightIcon,
      link: 'https://discord.gg/qfvjug',
      color: 'text-indigo-500'
    },
    {
      name: 'E-Mail',
      description: 'Schreibe mir eine E-Mail für geschäftliche Anfragen',
      icon: EnvelopeIcon,
      link: 'mailto:contact@qfvjug.com',
      color: 'text-green-500'
    },
    {
      name: 'Website',
      description: 'Besuche meine anderen Projekte und Links',
      icon: GlobeAltIcon,
      link: '#',
      color: 'text-blue-500'
    }
  ]

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Kontakt</h1>
          <p className="text-xl text-muted-foreground">
            Lass uns in Verbindung bleiben! Hier findest du alle Wege, mich zu erreichen.
          </p>
        </div>

        {/* Contact Methods */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {contactMethods.map((method, index) => {
            const Icon = method.icon
            return (
              <a
                key={index}
                href={method.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <div className="bg-card rounded-lg p-6 border border-border hover:border-primary/50 transition-all group-hover:shadow-lg">
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg bg-background ${method.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground mb-2">
                        {method.name}
                      </h3>
                      <p className="text-muted-foreground">
                        {method.description}
                      </p>
                    </div>
                  </div>
                </div>
              </a>
            )
          })}
        </div>

        {/* FAQ Section */}
        <div className="bg-card rounded-lg border border-border p-8">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
            Häufig gestellte Fragen
          </h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Wie kann ich VIP-Mitglied werden?
              </h3>
              <p className="text-muted-foreground">
                Kontaktiere mich über Discord oder YouTube. VIP-Mitgliedschaften werden 
                individuell vergeben und beinhalten exklusive Downloads und frühen Zugang zu neuen Inhalten.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Kann ich deine Mods und Tools kommerziell nutzen?
              </h3>
              <p className="text-muted-foreground">
                Die meisten meiner Downloads sind für den privaten Gebrauch bestimmt. 
                Für kommerzielle Nutzung kontaktiere mich bitte per E-Mail.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Nimmst du Auftragsarbeiten an?
              </h3>
              <p className="text-muted-foreground">
                Ja, ich nehme gelegentlich Auftragsarbeiten für Minecraft-Builds, 
                Unity-Projekte und Mod-Entwicklung an. Schreibe mir eine E-Mail mit deinen Anforderungen.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Wann kommen neue Videos?
              </h3>
              <p className="text-muted-foreground">
                Ich versuche regelmäßig neue Videos zu veröffentlichen. 
                Abonniere meinen YouTube-Kanal und aktiviere die Glocke, um keine neuen Videos zu verpassen!
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            Bleib auf dem Laufenden!
          </h2>
          <p className="text-muted-foreground mb-6">
            Verpasse keine neuen Videos, Downloads oder Updates
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <a
                href="https://youtube.com/@qfvjug"
                target="_blank"
                rel="noopener noreferrer"
              >
                <VideoCameraIcon className="w-5 h-5 mr-2" />
                YouTube abonnieren
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a
                href="https://discord.gg/qfvjug"
                target="_blank"
                rel="noopener noreferrer"
              >
                <ChatBubbleLeftRightIcon className="w-5 h-5 mr-2" />
                Discord beitreten
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

