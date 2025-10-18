import { useMemo, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const catalog: Record<string, Array<{ name: string; years: string; segment: string; engine: string; notes?: string }>> = {
  hyundai: [
    { name: "i10", years: "2007–present", segment: "Hatchback", engine: "1.0L/1.2L Petrol" },
    { name: "i20", years: "2008–present", segment: "Premium Hatchback", engine: "1.2L Petrol, 1.5L Diesel" },
    { name: "Grand i10 Nios", years: "2019–present", segment: "Hatchback", engine: "1.2L Petrol, CNG" },
    { name: "Aura", years: "2020–present", segment: "Compact Sedan", engine: "1.2L Petrol, CNG" },
    { name: "Verna", years: "2006–present", segment: "Mid-size Sedan", engine: "1.5L Turbo Petrol" },
    { name: "Venue", years: "2019–present", segment: "Subcompact SUV", engine: "1.2L/1.5L Petrol/Diesel" },
    { name: "Creta", years: "2015–present", segment: "Compact SUV", engine: "1.5L Petrol/Diesel" },
    { name: "Alcazar", years: "2021–present", segment: "SUV (3-row)", engine: "1.5L Petrol/Diesel" },
    { name: "Elantra", years: "1990–2023", segment: "Sedan", engine: "2.0L Petrol" },
    { name: "Tucson", years: "2004–present", segment: "SUV", engine: "2.0L Petrol/Diesel" },
    { name: "Kona Electric", years: "2018–present", segment: "EV", engine: "Electric" },
  ],
  tata: [
    { name: "Tiago", years: "2016–present", segment: "Hatchback", engine: "1.2L Petrol, CNG" },
    { name: "Tigor", years: "2017–present", segment: "Compact Sedan", engine: "1.2L Petrol, CNG" },
    { name: "Altroz", years: "2020–present", segment: "Premium Hatchback", engine: "1.2L Turbo Petrol, Diesel" },
    { name: "Punch", years: "2021–present", segment: "Micro SUV", engine: "1.2L Petrol" },
    { name: "Nexon", years: "2017–present", segment: "Compact SUV", engine: "1.5L Diesel, EV" },
    { name: "Nexon EV", years: "2020–present", segment: "EV SUV", engine: "Electric" },
    { name: "Harrier", years: "2019–present", segment: "Mid-size SUV", engine: "2.0L Diesel" },
    { name: "Safari", years: "1998–present", segment: "SUV (3-row)", engine: "2.0L Diesel" },
    { name: "Hexa", years: "2017–2020", segment: "MPV/SUV", engine: "2.2L Diesel" },
    { name: "Zest", years: "2014–2019", segment: "Compact Sedan", engine: "1.2L Petrol, 1.3L Diesel" },
  ],
  mahindra: [
    { name: "Bolero", years: "2000–present", segment: "SUV", engine: "1.5L/2.5L Diesel" },
    { name: "Scorpio", years: "2002–present", segment: "SUV", engine: "2.2L Diesel" },
    { name: "Scorpio-N", years: "2022–present", segment: "SUV", engine: "2.0L Turbo Petrol, 2.2L Diesel" },
    { name: "Thar", years: "2010–present", segment: "Lifestyle SUV", engine: "2.0L Turbo Petrol, 2.2L Diesel" },
    { name: "XUV300", years: "2019–present", segment: "Subcompact SUV", engine: "1.2L Turbo Petrol, 1.5L Diesel" },
    { name: "XUV400", years: "2022–present", segment: "EV SUV", engine: "Electric" },
    { name: "XUV500", years: "2011–2021", segment: "SUV", engine: "2.2L Diesel" },
    { name: "XUV700", years: "2021–present", segment: "SUV", engine: "2.0L Turbo Petrol, 2.2L Diesel" },
    { name: "Marazzo", years: "2018–present", segment: "MPV", engine: "1.5L Diesel" },
    { name: "TUV300", years: "2015–2020", segment: "SUV", engine: "1.5L Diesel" },
  ],
  toyota: [
    { name: "Glanza", years: "2019–present", segment: "Hatchback", engine: "1.2L Petrol" },
    { name: "Yaris", years: "2018–2021", segment: "Sedan", engine: "1.5L Petrol" },
    { name: "Camry", years: "1982–present", segment: "Sedan", engine: "2.5L Hybrid" },
    { name: "Corolla", years: "1966–present", segment: "Sedan", engine: "1.8L Petrol/Hybrid" },
    { name: "Innova Crysta", years: "2016–present", segment: "MPV", engine: "2.4L Diesel" },
    { name: "Innova HyCross", years: "2022–present", segment: "MPV", engine: "2.0L Hybrid" },
    { name: "Urban Cruiser", years: "2020–2022", segment: "Subcompact SUV", engine: "1.5L Petrol" },
    { name: "Fortuner", years: "2004–present", segment: "SUV", engine: "2.8L Diesel" },
    { name: "Hilux", years: "1968–present", segment: "Pickup", engine: "2.8L Diesel" },
    { name: "Hyryder", years: "2022–present", segment: "Compact SUV", engine: "1.5L Hybrid" },
  ],
};

function titleCase(s: string) {
  return s.replace(/(^|\s|-)\w/g, (m) => m.toUpperCase());
}

function fallbackModels(brandSlug: string) {
  const base = titleCase(brandSlug);
  return Array.from({ length: 12 }).map((_, i) => ({
    name: `${base} Model ${i + 1}`,
    years: `${2005 + i}–${2006 + i}`,
    segment: i % 2 === 0 ? "Hatchback" : "SUV",
    engine: i % 3 === 0 ? "1.2L Petrol" : "1.5L Diesel",
    notes: "Demo data for presentation",
  }));
}

const BrandDetails = () => {
  const params = useParams<{ brand: string }>();
  const navigate = useNavigate();
  const brandSlug = (params.brand || "").toLowerCase();
  const models = useMemo(() => catalog[brandSlug] ?? fallbackModels(brandSlug), [brandSlug]);
  const [query, setQuery] = useState("");
  const filtered = models.filter((m) =>
    [m.name, m.segment, m.engine].some((t) => t.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="min-h-screen">
      <Header />

      <section className="pt-32 pb-10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-3xl md:text-4xl font-bold">
                {titleCase(brandSlug)}
                <span className="block text-primary mt-2 text-xl font-semibold">Models & Specs</span>
              </h1>
              <Button variant="outline" onClick={() => navigate(-1)}>Back</Button>
            </div>
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <Input
                placeholder="Search models, engine, segment"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="md:col-span-2 h-12 bg-card border-border"
              />
              <Link to="/brands">
                <Button className="w-full h-12" variant="hero">All Brands</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-6 md:py-10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {filtered.map((m) => (
              <div key={m.name} className="bg-card border border-border rounded-xl p-5 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold">{m.name}</h3>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">{m.segment}</span>
                </div>
                <div className="text-sm text-muted-foreground space-y-1">
                  <div><span className="font-medium text-foreground">Years:</span> {m.years}</div>
                  <div><span className="font-medium text-foreground">Engine:</span> {m.engine}</div>
                  {m.notes && <div><span className="font-medium text-foreground">Notes:</span> {m.notes}</div>}
                </div>
                <div className="mt-4 flex gap-2">
                  <Button variant="outline" size="sm">View Specs</Button>
                  <Button variant="ghost" size="sm">Check Compatibility</Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BrandDetails;
