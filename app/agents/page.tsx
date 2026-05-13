import { Phone, Mail, MapPin } from 'lucide-react'

export default function AgentsPage() {
  const agents = [
    {
      id: 1,
      name: 'Jaby Yaronn N Claros',
      specialty: 'Licensed Real Estate Broker',
      phone: '+63 969-487-0030',
      email: 'jabyclaros.realty@gmail.com',
      location: 'Metro Manila',
      experience: '12 years',
      properties: 45,
      image: '/jaby.jpg',
    },
  ]

  return (
    <div className="min-h-screen bg-background dark:bg-primary py-20">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="section-title">Meet Our Agents</h1>
          <p className="section-subtitle">
            Professional and experienced real estate agents ready to help you
          </p>
        </div>

        {/* Agents Grid */}
        <div className="flex justify-center mb-12">
          {agents.map((agent) => (
            <div
              key={agent.id}
              className="glass-card p-8 rounded-2xl hover:shadow-xl transition-all duration-300 max-w-sm w-full"
            >
              {/* Agent Image/Avatar */}
              <div className="mb-4 flex justify-center">
  <img
    src={agent.image}
    alt={agent.name}
    className="w-32 h-32 rounded-full object-cover object-top border-4 border-accent shadow-lg"
  />
</div>

              {/* Agent Info */}
              <h3 className="text-2xl font-bold text-center mb-2">
                {agent.name}
              </h3>
              <p className="text-accent text-center font-semibold mb-4">
                {agent.specialty}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
                <div className="text-center">
                  <p className="text-2xl font-bold text-accent">
                    {agent.experience}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Experience
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-accent">
                    {agent.properties}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Properties
                  </p>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                  <MapPin size={16} className="text-accent flex-shrink-0" />
                  {agent.location}
                </div>
                <a
                  href={`tel:${agent.phone}`}
                  className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 hover:text-accent transition-colors"
                >
                  <Phone size={16} className="text-accent flex-shrink-0" />
                  {agent.phone}
                </a>
                <a
                  href={`mailto:${agent.email}`}
                  className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400 hover:text-accent transition-colors"
                >
                  <Mail size={16} className="text-accent flex-shrink-0" />
                  {agent.email}
                </a>
              </div>

              {/* Action Button */}
              <button className="btn-primary w-full">Contact Agent</button>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}
