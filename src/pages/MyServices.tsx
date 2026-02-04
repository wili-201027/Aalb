import { useState } from "react";
import { Plus, Minus, ExternalLink, AlertCircle } from "lucide-react";
import { MainLayout } from "@/components/layout/MainLayout";
import { ServiceCard } from "@/components/services/ServiceCard";
import { useGoogleSheets, StreamingService } from "@/hooks/useGoogleSheets";

// Mock user data - will be replaced with actual auth
const mockUserPlan = {
  maxServices: 5,
  activeServices: ["1", "2", "3"], // Netflix, Spotify, Disney+
};

const MyServices = () => {
  const { services, loading } = useGoogleSheets();
  const [activeServiceIds, setActiveServiceIds] = useState<string[]>(mockUserPlan.activeServices);
  const maxServices = mockUserPlan.maxServices;

  const activeServices = services.filter(s => activeServiceIds.includes(s.id));
  const availableServices = services.filter(s => !activeServiceIds.includes(s.id));
  const slotsRemaining = maxServices - activeServiceIds.length;

  const toggleService = (serviceId: string) => {
    if (activeServiceIds.includes(serviceId)) {
      setActiveServiceIds(prev => prev.filter(id => id !== serviceId));
    } else if (slotsRemaining > 0) {
      setActiveServiceIds(prev => [...prev, serviceId]);
    }
  };

  return (
    <MainLayout>
      <div className="container mx-auto px-4 md:px-6 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Mis Servicios
          </h1>
          <p className="text-muted-foreground">
            Gestiona los servicios de tu suscripción
          </p>
        </div>

        {/* Plan Status */}
        <div className="bg-card border border-border rounded-2xl p-6 mb-8 animate-slide-up">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-1">
                Tu Plan Actual
              </h2>
              <p className="text-muted-foreground">
                Plan de {maxServices} servicios
              </p>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">
                  {activeServiceIds.length}
                </div>
                <div className="text-xs text-muted-foreground">Activos</div>
              </div>
              <div className="w-px h-10 bg-border" />
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground">
                  {slotsRemaining}
                </div>
                <div className="text-xs text-muted-foreground">Disponibles</div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4">
            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${(activeServiceIds.length / maxServices) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Active Services */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <span className="w-2 h-2 bg-success rounded-full" />
            Servicios Activos ({activeServiceIds.length})
          </h2>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="service-card animate-pulse">
                  <div className="aspect-video bg-secondary" />
                  <div className="p-4 space-y-2">
                    <div className="h-4 bg-secondary rounded w-3/4" />
                    <div className="h-3 bg-secondary rounded w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : activeServices.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeServices.map((service, index) => (
                <div
                  key={service.id}
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <ServiceCard
                    service={service}
                    isActive={true}
                    showActions={true}
                    onToggle={() => toggleService(service.id)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-card border border-border rounded-2xl">
              <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                No tienes servicios activos. Añade algunos de la lista de abajo.
              </p>
            </div>
          )}
        </section>

        {/* Available Services */}
        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            Servicios Disponibles ({availableServices.length})
          </h2>
          
          {slotsRemaining === 0 && (
            <div className="bg-secondary/50 border border-border rounded-xl p-4 mb-4 flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-primary flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                Has alcanzado el límite de tu plan. Quita un servicio o mejora tu plan para añadir más.
              </p>
            </div>
          )}
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {availableServices.map((service, index) => (
              <div
                key={service.id}
                className={`animate-slide-up ${slotsRemaining === 0 ? "opacity-50" : ""}`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <ServiceCard
                  service={service}
                  isActive={false}
                  showActions={true}
                  onToggle={slotsRemaining > 0 ? () => toggleService(service.id) : undefined}
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default MyServices;