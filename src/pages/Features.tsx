import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Activity, Brain, Battery, Code2, FileCheck, DollarSign, Calendar, Gauge, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";

const Features = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [hash]);

  const features = [
    {
      icon: Activity,
      title: "Advanced Diagnostics",
      slug: "advanced-diagnostics",
      description: "Professional-grade OBD diagnostics at your fingertips",
      details: [
        "Read and clear DTCs (Diagnostic Trouble Codes)",
        "View freeze frame data for better troubleshooting",
        "Access manufacturer-specific codes",
        "Detailed code explanations and severity ratings",
        "Historical code tracking and trends",
      ],
      example: {
        code: "P0420",
        title: "Catalyst System Efficiency Below Threshold",
        severity: "Medium",
        explanation: "Your catalytic converter may not be working efficiently. This could be due to a failing converter, oxygen sensor issues, or exhaust leaks.",
      },
    },
    {
      icon: Brain,
      title: "Smart Mechanic AI",
      slug: "smart-mechanic-ai",
      description: "Your personal AI-powered automotive expert",
      details: [
        "Step-by-step repair guidance",
        "Parts identification and recommendations",
        "Labor time estimates",
        "DIY vs professional repair suggestions",
        "Video tutorials and diagrams",
      ],
      example: {
        query: "P0420 - What should I do?",
        steps: [
          "Check oxygen sensor readings",
          "Inspect for exhaust leaks",
          "Test catalytic converter efficiency",
          "Verify engine fuel trim values",
        ],
        recommendation: "Recommended: Professional inspection. Estimated cost: $400-$1,200",
      },
    },
    {
      icon: Gauge,
      title: "Live Data Streaming",
      slug: "live-data-streaming",
      description: "Real-time monitoring of 50+ vehicle parameters",
      details: [
        "Engine RPM and load",
        "Coolant and oil temperature",
        "Fuel system pressure",
        "Oxygen sensor voltages",
        "Customizable dashboards",
      ],
    },
    {
      icon: Battery,
      title: "Battery Health",
      slug: "battery-health",
      description: "Comprehensive battery monitoring and alerts",
      details: [
        "State of Charge (SOC) tracking",
        "State of Health (SOH) analysis",
        "Voltage and current monitoring",
        "Predictive failure alerts",
        "Charging system diagnostics",
      ],
    },
    {
      icon: Code2,
      title: "Advanced Coding",
      slug: "advanced-coding",
      description: "Unlock hidden features and customize settings",
      details: [
        "Enable convenience features",
        "Customize lighting behavior",
        "Adjust comfort settings",
        "Performance tuning options",
        "Safety-checked modifications",
      ],
    },
    {
      icon: FileCheck,
      title: "Used Car Check",
      slug: "used-car-check",
      description: "Verify vehicle condition before purchase",
      details: [
        "Odometer verification",
        "Hidden code history",
        "Component health status",
        "Previous repairs detected",
        "Detailed inspection report",
      ],
    },
    {
      icon: DollarSign,
      title: "Repair Cost Estimates",
      slug: "repair-cost-estimates",
      description: "Know what you'll pay before you commit",
      details: [
        "Location-based pricing",
        "Parts and labor breakdown",
        "Multiple shop comparisons",
        "DIY cost calculations",
        "Average market prices",
      ],
    },
    {
      icon: Calendar,
      title: "Maintenance Scheduler",
      slug: "maintenance-scheduler",
      description: "Never miss important service intervals",
      details: [
        "Manufacturer schedules",
        "Mileage-based reminders",
        "Time-based notifications",
        "Service history tracking",
        "Export for resale value",
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-glow-pulse" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <span className="text-sm text-primary font-medium">Complete Feature Set</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Everything You Need for
              <span className="block text-primary mt-2">Professional Diagnostics</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              From basic code reading to advanced AI-powered repair guidance, 
              TorqIQ provides all the tools you need to maintain and diagnose your vehicle.
            </p>
          </div>
        </div>
      </section>

      {/* Features Detail */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-32">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                id={feature.slug}
                className={`grid md:grid-cols-2 gap-12 items-center animate-fade-in ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? "md:order-2" : ""}>
                  <div className="mb-6">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-6">
                      <feature.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">{feature.title}</h2>
                    <p className="text-lg text-muted-foreground mb-6">{feature.description}</p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {feature.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{detail}</span>
                      </li>
                    ))}
                  </ul>

                  <Link to="/dashboard">
                    <Button variant="hero">
                      Open in Dashboard
                    </Button>
                  </Link>
                </div>

                {/* Example/Visual */}
                <div className={index % 2 === 1 ? "md:order-1" : ""}>
                  <div className="bg-card border border-border rounded-xl p-6 shadow-xl">
                    {feature.example && 'code' in feature.example ? (
                      <>
                        <div className="flex items-start gap-4 mb-6">
                          <AlertTriangle className="w-8 h-8 text-orange-500 mt-1" />
                          <div>
                            <div className="text-sm text-muted-foreground mb-1">
                              Code: {feature.example.code}
                            </div>
                            <h3 className="text-xl font-semibold mb-2">{feature.example.title}</h3>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 mb-4">
                              <span className="text-sm text-orange-500 font-medium">
                                Severity: {feature.example.severity}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {feature.example.explanation}
                            </p>
                          </div>
                        </div>
                      </>
                    ) : feature.example && 'query' in feature.example ? (
                      <>
                        <div className="mb-4 p-4 bg-muted rounded-lg">
                          <div className="text-sm text-muted-foreground mb-2">User Query:</div>
                          <div className="font-medium">{feature.example.query}</div>
                        </div>
                        <div className="space-y-3 mb-4">
                          <div className="text-sm font-semibold text-foreground">Recommended Steps:</div>
                          {feature.example.steps.map((step, i) => (
                            <div key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                              <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-xs font-medium text-primary">{i + 1}</span>
                              </div>
                              <span>{step}</span>
                            </div>
                          ))}
                        </div>
                        <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                          <div className="text-sm text-primary font-medium">
                            {feature.example.recommendation}
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                        <feature.icon className="w-16 h-16 text-primary/20" />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-card/50 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/10 to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to experience all features?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Start your free trial today and see why thousands of car owners trust TorqIQ.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/dashboard">
                <Button variant="hero" size="lg">
                  Start Free Trial
                </Button>
              </Link>
              <Link to="/pricing">
                <Button variant="outline" size="lg">
                  View Pricing
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Features;
