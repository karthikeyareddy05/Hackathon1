import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "What vehicles are compatible with TorqIQ?",
      answer: "TorqIQ works with any vehicle manufactured after 1996 (OBD-II standard) in the United States and after 2001 in Europe. This includes cars, trucks, SUVs, and hybrid vehicles from all major manufacturers.",
    },
    {
      question: "Do I need any special equipment?",
      answer: "Yes, you'll need an OBD-II Bluetooth or WiFi adapter. We recommend our TorqIQ Universal Adapter for the best experience, but any standard OBD-II adapter will work with the app.",
    },
    {
      question: "Can I clear check engine lights?",
      answer: "Yes! TorqIQ allows you to read, understand, and clear diagnostic trouble codes (DTCs). However, we recommend addressing the underlying issue first to prevent the light from returning.",
    },
    {
      question: "Is the AI mechanic feature accurate?",
      answer: "Our AI mechanic is trained on millions of repair cases and manufacturer data, achieving 98% accuracy in diagnostics. However, for complex issues, we always recommend consulting with a certified mechanic.",
    },
    {
      question: "What's included in the free plan?",
      answer: "The free plan includes basic diagnostics, DTC reading, and limited AI assistance. Pro features include real-time monitoring, advanced coding, unlimited AI queries, and export capabilities.",
    },
    {
      question: "Can I monitor multiple vehicles?",
      answer: "Yes! Pro and Fleet plans support multiple vehicle profiles. You can easily switch between vehicles and maintain separate diagnostic histories for each.",
    },
    {
      question: "Is my vehicle data secure?",
      answer: "Absolutely. All data is encrypted end-to-end and stored securely. We never sell your data to third parties, and you can delete your information at any time.",
    },
    {
      question: "Do you offer refunds?",
      answer: "Yes, we offer a 30-day money-back guarantee on all paid plans. If you're not satisfied for any reason, contact our support team for a full refund.",
    },
  ];

  return (
    <section className="py-20 md:py-32 relative">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm text-primary font-medium">FAQ</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground">
            Got questions? We've got answers. Can't find what you're looking for?{" "}
            <a href="#" className="text-primary hover:underline font-medium">
              Contact support
            </a>
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="w-full space-y-4 animate-fade-in">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card border border-border rounded-lg px-6 hover:border-primary/50 transition-all"
            >
              <AccordionTrigger className="text-left text-base md:text-lg font-semibold text-foreground hover:text-primary hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed pt-2">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQ;
