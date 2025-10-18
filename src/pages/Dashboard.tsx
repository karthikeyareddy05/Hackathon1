import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Activity, AlertTriangle, Battery, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";

const Dashboard = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Monitor your vehicle's health and diagnostics</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="p-6 bg-card border-border hover:border-primary/50 transition-all">
              <div className="flex items-center justify-between mb-4">
                <Activity className="w-8 h-8 text-primary" />
                <span className="text-2xl font-bold">98%</span>
              </div>
              <h3 className="font-semibold mb-1">Vehicle Health</h3>
              <p className="text-sm text-muted-foreground">All systems normal</p>
            </Card>

            <Card className="p-6 bg-card border-border hover:border-primary/50 transition-all">
              <div className="flex items-center justify-between mb-4">
                <AlertTriangle className="w-8 h-8 text-orange-500" />
                <span className="text-2xl font-bold">2</span>
              </div>
              <h3 className="font-semibold mb-1">Active Codes</h3>
              <p className="text-sm text-muted-foreground">Minor issues detected</p>
            </Card>

            <Card className="p-6 bg-card border-border hover:border-primary/50 transition-all">
              <div className="flex items-center justify-between mb-4">
                <Battery className="w-8 h-8 text-green-500" />
                <span className="text-2xl font-bold">92%</span>
              </div>
              <h3 className="font-semibold mb-1">Battery SOH</h3>
              <p className="text-sm text-muted-foreground">Good condition</p>
            </Card>

            <Card className="p-6 bg-card border-border hover:border-primary/50 transition-all">
              <div className="flex items-center justify-between mb-4">
                <Clock className="w-8 h-8 text-blue-500" />
                <span className="text-2xl font-bold">30</span>
              </div>
              <h3 className="font-semibold mb-1">Days to Service</h3>
              <p className="text-sm text-muted-foreground">Oil change due</p>
            </Card>
          </div>

          <Card className="p-8 bg-card border-border text-center">
            <h2 className="text-2xl font-bold mb-4">Connect Your Scanner</h2>
            <p className="text-muted-foreground mb-6">Start by connecting your OBD-II adapter to begin diagnostics</p>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
