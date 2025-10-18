import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Link } from "react-router-dom";

const Brands = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const brands = [
    "Acura", "Alfa Romeo", "Aston Martin", "Audi", "Bentley", "BMW", "Bugatti", "Buick",
    "Cadillac", "Chevrolet", "Chrysler", "Citroën", "Dacia", "Dodge", "Ferrari", "Fiat",
    "Ford", "Genesis", "GMC", "Honda", "Hyundai", "Infiniti", "Jaguar", "Jeep",
    "Kia", "Lamborghini", "Land Rover", "Lexus", "Lincoln", "Lotus", "Maserati", "Mazda",
    "McLaren", "Mercedes-Benz", "Mini", "Mitsubishi", "Nissan", "Opel", "Peugeot", "Porsche",
    "Ram", "Renault", "Rolls-Royce", "Saab", "Seat", "Skoda", "Smart", "Subaru",
    "Suzuki", "Tesla", "Toyota", "Volkswagen", "Volvo",
  ];

  const filteredBrands = brands.filter((brand) =>
    brand.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toSlug = (name: string) =>
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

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
              <span className="text-sm text-primary font-medium">100+ Manufacturers</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Compatible Vehicle
              <span className="block text-primary mt-2">Brands</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              TorqIQ works with all major automotive manufacturers. Find your vehicle brand below.
            </p>

            {/* Search Bar */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for a brand..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-12 bg-card border-border"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Brands Grid */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {filteredBrands.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredBrands.map((brand, index) => (
                  <Link key={brand} to={`/brands/${toSlug(brand)}`} className="block">
                    <div
                      className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10 cursor-pointer animate-fade-in group"
                      style={{ animationDelay: `${index * 0.02}s` }}
                    >
                      <div className="flex items-center justify-center h-full">
                        <span className="text-lg font-semibold text-center text-foreground group-hover:text-primary transition-colors">
                          {brand}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-xl text-muted-foreground">
                  No brands found matching "{searchQuery}"
                </p>
              </div>
            )}

            {/* Info Section */}
            <div className="mt-16 p-8 bg-card/50 border border-border rounded-xl">
              <h3 className="text-2xl font-bold mb-4 text-center">Compatibility Information</h3>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">100+</div>
                  <div className="text-sm text-muted-foreground">Supported Brands</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">1996+</div>
                  <div className="text-sm text-muted-foreground">US Vehicles (OBD-II)</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary mb-2">2001+</div>
                  <div className="text-sm text-muted-foreground">European Vehicles (EOBD)</div>
                </div>
              </div>
              <p className="text-center text-sm text-muted-foreground mt-6">
                Don't see your brand? Contact us for compatibility verification.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Brands;
