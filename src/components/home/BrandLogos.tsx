const BrandLogos = () => {
  const brands = [
    "BMW", "Mercedes", "Audi", "Volkswagen", "Toyota", "Honda", 
    "Ford", "Chevrolet", "Nissan", "Hyundai", "Tesla", "Porsche"
  ];

  return (
    <section className="py-16 md:py-20 border-y border-border bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-2">
            Works With All Major Brands
          </h3>
          <p className="text-2xl md:text-3xl font-bold text-foreground">
            Compatible with 100+ Car Manufacturers
          </p>
        </div>

        {/* Brand Grid */}
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 md:gap-8">
          {brands.map((brand, index) => (
            <div
              key={brand}
              className="flex items-center justify-center p-6 bg-card border border-border rounded-lg hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 animate-fade-in group"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <span className="text-lg font-semibold text-muted-foreground group-hover:text-primary transition-colors">
                {brand}
              </span>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground">
            And many more! Check our{" "}
            <a href="/brands" className="text-primary hover:underline font-medium">
              full compatibility list
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default BrandLogos;
