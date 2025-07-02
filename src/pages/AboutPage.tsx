import { motion } from 'framer-motion'
import { Users, Target, Award, Lightbulb } from '@/components/icons'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'

export function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Mission',
      description:
        'To provide developers with the best tools and practices for building modern React applications.',
    },
    {
      icon: Users,
      title: 'Community',
      description:
        'Building a community of developers who share knowledge and best practices.',
    },
    {
      icon: Award,
      title: 'Quality',
      description:
        'Maintaining the highest standards in code quality, performance, and user experience.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description:
        'Continuously evolving with the latest technologies and development practices.',
    },
  ]

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About React Boilerplate Pro
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto text-balance">
            We believe in empowering developers with the right tools and
            practices to build exceptional applications efficiently and
            effectively.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary-600" />
                    </div>
                    <CardTitle>{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-2xl p-8 md:p-12"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Built for Developers, by Developers
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Our boilerplate is crafted with real-world experience and
              incorporates feedback from hundreds of developers. Every feature
              is designed to solve actual problems and improve your development
              workflow.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              <div>
                <div className="text-3xl font-bold text-primary-600 mb-2">
                  50+
                </div>
                <div className="text-gray-600">Pre-built Components</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600 mb-2">
                  10+
                </div>
                <div className="text-gray-600">Automation Scripts</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary-600 mb-2">
                  100%
                </div>
                <div className="text-gray-600">TypeScript Coverage</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
