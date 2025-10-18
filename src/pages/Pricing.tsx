import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle2, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { createOrder } from "@/lib/api";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("monthly");
  const navigate = useNavigate();

  const plans = [
    {
      name: "Free",
      description: "Perfect for occasional diagnostics",
      price: { monthly: 0, annual: 0 },
      features: [
        "Basic DTC reading",
        "Code clearing",
        "Limited AI assistance (5/month)",
        "Export basic reports",
        "1 vehicle profile",
        "Community support",
      ],
      limitations: [
        "No live data streaming",
        "No advanced coding",
        "No repair cost estimates",
      ],
      cta: "Get Started",
      popular: false,
    },
    {
      name: "Pro",
      description: "For enthusiasts and DIYers",
      price: { monthly: 12.99, annual: 119.99 },
      features: [
        "Everything in Free",
        "Unlimited AI assistance",
        "Real-time live data streaming",
        "Advanced coding features",
        "Battery health monitoring",
        "Repair cost estimates",
        "Maintenance scheduler",
        "Up to 5 vehicle profiles",
        "Priority support",
        "Export detailed reports (PDF)",
      ],
      limitations: [],
      cta: "Start Free Trial",
      popular: true,
    },
    {
      name: "Fleet",
      description: "For businesses and workshops",
      price: { monthly: 49.99, annual: 479.99 },
      features: [
        "Everything in Pro",
        "Unlimited vehicle profiles",
        "Multi-user access",
        "Fleet management dashboard",
        "Advanced analytics",
        "White-label reports",
        "API access",
        "Dedicated account manager",
        "24/7 priority support",
        "Custom integrations",
      ],
      limitations: [],
      cta: "Contact Sales",
      popular: false,
    },
  ];

  const faqs = [
    {
      question: "Can I switch plans at any time?",
      answer: "Yes! You can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.",
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for annual plans.",
    },
    {
      question: "Is there a free trial?",
      answer: "Yes! Pro plan includes a 14-day free trial. No credit card required to start.",
    },
    {
      question: "What's your refund policy?",
      answer: "We offer a 30-day money-back guarantee on all paid plans. If you're not satisfied, we'll refund your payment in full.",
    },
  ];

  const getSavings = (plan: typeof plans[0]) => {
    if (plan.price.annual === 0) return 0;
    const monthlyTotal = plan.price.monthly * 12;
    const savings = monthlyTotal - plan.price.annual;
    const percentage = Math.round((savings / monthlyTotal) * 100);
    return percentage;
  };

  const handleBuy = async (plan: (typeof plans)[number]) => {
    try {
      if (plan.price.monthly === 0 && plan.price.annual === 0) {
        navigate("/dashboard");
        return;
      }
      const price = billingCycle === "annual" ? plan.price.annual : plan.price.monthly;
      const amount = Math.round(price * 100); // paise
      const { key, order } = await createOrder({ amount, currency: "INR", plan: plan.name, notes: { billingCycle } });
      const rzp = new (window as any).Razorpay({
        key,
        amount,
        currency: "INR",
        name: "TorqIQ",
        description: `${plan.name} - ${billingCycle}`,
        order_id: order.id,
        handler: () => {
          navigate("/dashboard");
        },
        theme: { color: "#f97316" },
      });
      rzp.open();
    } catch (e) {
      console.error(e);
      // Fallback to Razorpay.me link if provided by user
      window.open("https://razorpay.me/@anumalalokesh", "_blank");
    }
  };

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
              <span className="text-sm text-primary font-medium">Simple Pricing</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Choose the Right Plan
              <span className="block text-primary mt-2">For Your Needs</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Start with our free plan and upgrade anytime. All paid plans include a 14-day free trial.
            </p>

            {/* Billing Toggle */}
            <div className="inline-flex items-center gap-4 p-1 bg-card border border-border rounded-lg">
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                  billingCycle === "monthly"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle("annual")}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                  billingCycle === "annual"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Annual
                <span className="ml-2 text-xs bg-green-500/20 text-green-500 px-2 py-0.5 rounded-full">
                  Save 20%
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, index) => (
              <div
                key={plan.name}
                className={`relative bg-card border rounded-2xl p-8 animate-fade-in ${
                  plan.popular
                    ? "border-primary shadow-2xl shadow-primary/20 scale-105"
                    : "border-border"
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-sm font-medium rounded-full shadow-lg">
                    Most Popular
                  </div>
                )}

                {/* Plan Header */}
                <div className="mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>

                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl font-bold">
                      ${billingCycle === "monthly" ? plan.price.monthly : Math.round(plan.price.annual / 12)}
                    </span>
                    <span className="text-muted-foreground">/month</span>
                  </div>

                  {billingCycle === "annual" && plan.price.annual > 0 && (
                    <div className="text-sm text-muted-foreground">
                      Billed ${plan.price.annual}/year
                      {getSavings(plan) > 0 && (
                        <span className="ml-2 text-green-500 font-medium">
                          Save {getSavings(plan)}%
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* CTA Button */}
                {plan.price.monthly === 0 && plan.price.annual === 0 ? (
                  <Link to="/dashboard" className="block mb-8">
                    <Button variant={plan.popular ? "hero" : "outline"} size="lg" className="w-full">
                      {plan.cta}
                    </Button>
                  </Link>
                ) : (
                  <div className="mb-8">
                    <Button
                      onClick={() => handleBuy(plan)}
                      variant={plan.popular ? "hero" : "outline"}
                      size="lg"
                      className="w-full"
                    >
                      {plan.cta}
                    </Button>
                  </div>
                )}

                {/* Features */}
                <div className="space-y-4">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-foreground">{feature}</span>
                    </div>
                  ))}

                  {plan.limitations.length > 0 && (
                    <>
                      <div className="border-t border-border my-4" />
                      {plan.limitations.map((limitation) => (
                        <div key={limitation} className="flex items-start gap-3 opacity-50">
                          <X className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{limitation}</span>
                        </div>
                      ))}
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-32 bg-card/50">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">
              Got questions? We've got answers.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-lg px-6 hover:border-primary/50 transition-all"
              >
                <AccordionTrigger className="text-left font-semibold hover:text-primary hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pt-2">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">
              Still have questions?
            </p>
            <Button variant="outline">Contact Support</Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pricing;
