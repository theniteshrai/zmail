import { Shield, Zap, Globe, Lock, Headphones, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Advanced spam protection, virus scanning, and end-to-end encryption for your emails.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Optimized servers across multiple locations ensure instant email delivery worldwide.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Servers in multiple countries provide the best performance wherever you are.",
  },
  {
    icon: Lock,
    title: "100% Privacy",
    description: "Your data is encrypted and never shared with third parties. Full GDPR compliance.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Expert support team available round the clock via chat, email, and phone.",
  },
  {
    icon: TrendingUp,
    title: "99.9% Uptime",
    description: "Reliable infrastructure with guaranteed uptime and automatic failover systems.",
  },
];

export function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-dark mb-4">
            Why Choose <span className="gradient-text">ZenMail</span>
          </h2>
          <p className="text-lg text-text-gray max-w-2xl mx-auto">
            Enterprise-grade features designed for businesses of all sizes
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                hover
                className="border-2 border-transparent hover:border-primary/20 transition-all duration-300"
              >
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-light">
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-text-dark mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-text-gray leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
