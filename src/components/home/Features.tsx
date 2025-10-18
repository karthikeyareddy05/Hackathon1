import { Activity, Brain, Battery, Code2, FileCheck, DollarSign, Calendar, Gauge } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";

const Features = () => {
  const features = [
    {
      icon: Activity,
      title: "Advanced Diagnostics",
      description: "Read and clear DTCs with detailed explanations. Identify issues before they become expensive repairs.",
      color: "from-orange-500 to-red-500",
      slug: "advanced-diagnostics",
    },
    {
      icon: Brain,
      title: "Smart Mechanic AI",
      description: "AI-powered assistant provides step-by-step repair guidance and parts recommendations.",
      color: "from-blue-500 to-purple-500",
      slug: "smart-mechanic-ai",
    },
    {
      icon: Gauge,
      title: "Live Data Streaming",
      description: "Monitor real-time sensor data: RPM, temperature, voltage, and 50+ parameters.",
      color: "from-green-500 to-emerald-500",
      slug: "live-data-streaming",
    },
    {
      icon: Battery,
      title: "Battery Health",
      description: "Track battery SOC and SOH. Get alerts before battery failure occurs.",
      color: "from-yellow-500 to-orange-500",
      slug: "battery-health",
    },
    {
      icon: Code2,
      title: "Advanced Coding",
      description: "Unlock hidden features and customize your vehicle settings safely and easily.",
      color: "from-pink-500 to-rose-500",
      slug: "advanced-coding",
    },
    {
      icon: FileCheck,
      title: "Used Car Check",
      description: "Verify odometer readings and uncover hidden issues before purchase.",
      color: "from-indigo-500 to-blue-500",
      slug: "used-car-check",
    },
    {
      icon: DollarSign,
      title: "Repair Cost Estimates",
      description: "Get instant repair cost estimates based on your location and vehicle.",
      color: "from-cyan-500 to-teal-500",
      slug: "repair-cost-estimates",
    },
    {
      icon: Calendar,
      title: "Maintenance Scheduler",
      description: "Never miss scheduled maintenance with smart reminders and service history.",
      color: "from-violet-500 to-purple-500",
      slug: "maintenance-scheduler",
    },
  ];

  return (
    <section className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm text-primary font-medium">Powerful Features</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Everything You Need for
            <span className="block text-primary mt-2">Professional Diagnostics</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive tools and features designed for both professionals and car enthusiasts.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Link key={feature.title} to={`/features#${feature.slug}`} className="block">
              <Card
                className="group relative p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 animate-fade-in cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div className="mb-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} p-2.5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-full h-full text-white" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Effect */}
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
