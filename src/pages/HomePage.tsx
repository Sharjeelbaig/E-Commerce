import { motion } from "framer-motion";
import { ArrowRight, Code, Zap, Shield, Palette } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

export function HomePage() {
  const features = [
    {
      icon: Code,
      title: "Modern Development",
      description:
        "Built with TypeScript, React 18, and the latest development tools for a superior developer experience.",
    },
    {
      icon: Zap,
      title: "Performance Optimized",
      description:
        "Code splitting, lazy loading, and optimized bundle sizes ensure lightning-fast load times.",
    },
    {
      icon: Shield,
      title: "Type Safe",
      description:
        "Full TypeScript support with strict type checking to catch errors before they reach production.",
    },
    {
      icon: Palette,
      title: "Beautiful UI",
      description:
        "Carefully crafted components with Tailwind CSS and smooth animations using Framer Motion.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <DotLottieReact
              src="../../assets/animations/glassmorphism/DotsAnimatingGlass.json"
              loop
              autoplay
              className="w-88 h-52 mx-auto mb-6"
            />
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              React Boilerplate
              <span className="text-primary-600 block">Pro</span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto text-balance">
              A comprehensive React boilerplate with modern development
              practices, automation tools, and everything you need to build
              amazing applications.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="group">
                Get Started
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                View Documentation
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Built with industry best practices and modern tools to accelerate
              your development workflow.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-primary-600" />
                      </div>
                      <CardTitle>{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Build Something Amazing?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Start your next project with our comprehensive boilerplate and
              save weeks of setup time.
            </p>
            <Button
              size="lg"
              className="bg-white text-black hover:bg-gray-100 hover:text-black"
            >
              Start Building Now
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
