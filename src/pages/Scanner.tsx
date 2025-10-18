import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Bluetooth, Wifi, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";

type PairingState = "idle" | "detecting" | "pairing" | "reading" | "success" | "error";

const Scanner = () => {
  const [pairingState, setPairingState] = useState<PairingState>("idle");
  const [progress, setProgress] = useState(0);

  const startPairing = () => {
    setPairingState("detecting");
    setProgress(0);

    // Simulate pairing process
    const stages = [
      { state: "detecting" as PairingState, duration: 2000, progress: 25 },
      { state: "pairing" as PairingState, duration: 2000, progress: 50 },
      { state: "reading" as PairingState, duration: 2000, progress: 75 },
      { state: "success" as PairingState, duration: 1000, progress: 100 },
    ];

    stages.forEach((stage, index) => {
      setTimeout(() => {
        setPairingState(stage.state);
        setProgress(stage.progress);
      }, stages.slice(0, index).reduce((sum, s) => sum + s.duration, 0));
    });
  };

  const resetPairing = () => {
    setPairingState("idle");
    setProgress(0);
  };

  const getStateMessage = () => {
    switch (pairingState) {
      case "detecting":
        return "Detecting adapter...";
      case "pairing":
        return "Establishing connection...";
      case "reading":
        return "Reading vehicle data...";
      case "success":
        return "Connected successfully!";
      case "error":
        return "Connection failed. Please try again.";
      default:
        return "Ready to connect";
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
              <span className="text-sm text-primary font-medium">Universal Adapter</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Connect Your
              <span className="block text-primary mt-2">OBD-II Adapter</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Simple pairing wizard to connect your diagnostic adapter in seconds.
              Works with Bluetooth and WiFi adapters.
            </p>
          </div>
        </div>
      </section>

      {/* Adapter Types */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Supported Adapters</h2>
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <div className="bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition-all">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-500/5 flex items-center justify-center mb-6">
                  <Bluetooth className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Bluetooth Adapters</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Quick pairing process</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Works up to 30 feet away</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Low power consumption</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Compatible with iOS & Android</span>
                  </li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition-all">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center mb-6">
                  <Wifi className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">WiFi Adapters</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Faster data transfer</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Extended range coverage</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Multiple device connection</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>Stable connection</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pairing Wizard */}
      <section className="py-16 md:py-20 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Pairing Wizard</h2>

            <div className="bg-card border border-border rounded-2xl p-8 shadow-xl">
              {/* Status Icon */}
              <div className="flex justify-center mb-8">
                {pairingState === "idle" && (
                  <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center">
                    <Bluetooth className="w-12 h-12 text-muted-foreground" />
                  </div>
                )}
                {(pairingState === "detecting" || pairingState === "pairing" || pairingState === "reading") && (
                  <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center animate-glow-pulse">
                    <Loader2 className="w-12 h-12 text-primary animate-spin" />
                  </div>
                )}
                {pairingState === "success" && (
                  <div className="w-24 h-24 rounded-full bg-green-500/10 flex items-center justify-center">
                    <CheckCircle2 className="w-12 h-12 text-green-500" />
                  </div>
                )}
                {pairingState === "error" && (
                  <div className="w-24 h-24 rounded-full bg-destructive/10 flex items-center justify-center">
                    <AlertCircle className="w-12 h-12 text-destructive" />
                  </div>
                )}
              </div>

              {/* Status Message */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-semibold mb-2">{getStateMessage()}</h3>
                {pairingState !== "idle" && pairingState !== "success" && pairingState !== "error" && (
                  <p className="text-muted-foreground">Please wait while we connect to your vehicle...</p>
                )}
                {pairingState === "success" && (
                  <p className="text-muted-foreground">Your adapter is ready to use!</p>
                )}
              </div>

              {/* Progress Bar */}
              {pairingState !== "idle" && pairingState !== "error" && (
                <div className="mb-8">
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-primary-glow transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="text-sm text-center text-muted-foreground mt-2">{progress}%</div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col gap-4">
                {pairingState === "idle" && (
                  <Button variant="hero" size="lg" onClick={startPairing} className="w-full">
                    Start Pairing
                  </Button>
                )}
                {pairingState === "success" && (
                  <>
                    <Link to="/dashboard" className="w-full">
                      <Button variant="hero" size="lg" className="w-full">
                        Open Dashboard
                      </Button>
                    </Link>
                    <Button variant="outline" size="lg" onClick={resetPairing} className="w-full">
                      Connect Another Device
                    </Button>
                  </>
                )}
                {pairingState === "error" && (
                  <>
                    <Button variant="hero" size="lg" onClick={startPairing} className="w-full">
                      Retry Connection
                    </Button>
                    <Button variant="outline" size="lg" onClick={resetPairing} className="w-full">
                      Cancel
                    </Button>
                  </>
                )}
              </div>

              {/* Help Text */}
              {pairingState === "idle" && (
                <div className="mt-8 p-4 bg-muted rounded-lg">
                  <h4 className="font-semibold mb-2 text-sm">Before you start:</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Make sure your adapter is plugged into the OBD-II port</li>
                    <li>• Turn on your vehicle's ignition</li>
                    <li>• Enable Bluetooth/WiFi on your device</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Scanner;
