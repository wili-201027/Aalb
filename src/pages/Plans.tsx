import { Check } from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { useGoogleSheets } from "@/hooks/useGoogleSheets";

const Plans = () => {
  const { pricing, loading } = useGoogleSheets();

  const handleSelectPlan = (planId: string) => {
    // TODO: Implement Stripe checkout when enabled
    console.log("Selected plan:", planId);
    alert("Los pagos requieren activar Stripe. Por favor, actívalo primero.");
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Elige tu Plan
          </h1>
          <p className="text-muted-foreground">
            Selecciona cuántos servicios de streaming quieres incluir en tu suscripción
          </p>
        </div>

        {/* Pricing Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-card border border-border rounded-2xl p-6 animate-pulse">
                <div className="h-8 bg-secondary rounded w-1/2 mb-4" />
                <div className="h-12 bg-secondary rounded w-3/4 mb-4" />
                <div className="h-10 bg-secondary rounded" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {pricing.map((plan, index) => (
              <div
                key={plan.id}
                className={`relative bg-card border rounded-2xl p-6 transition-all hover:scale-105 animate-slide-up ${
                  plan.popular 
                    ? "border-primary glow-primary" 
                    : "border-border hover:border-primary/50"
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                    Popular
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-foreground mb-1">
                    {plan.services}
                  </div>
                  <div className="text-muted-foreground">servicios</div>
                </div>

                <div className="text-center mb-6">
                  <span className="text-3xl font-bold text-foreground">€{plan.price}</span>
                  <span className="text-muted-foreground">/mes</span>
                </div>

                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-success" />
                    Acceso a {plan.services} plataformas
                  </li>
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-success" />
                    Cambio de servicios ilimitado
                  </li>
                  <li className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-success" />
                    Sin permanencia
                  </li>
                </ul>

                <button
                  onClick={() => handleSelectPlan(plan.id)}
                  className={`w-full py-3 rounded-xl font-semibold transition-colors ${
                    plan.popular
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  Seleccionar
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Plans;