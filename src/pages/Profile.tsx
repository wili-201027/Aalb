import { User, LogOut, CreditCard, Settings, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { MainLayout } from "@/components/layout/MainLayout";
import { useGoogleSheets } from "@/hooks/useGoogleSheets";

// Mock user data - will be replaced with actual auth
const mockUser = {
  email: "usuario@ejemplo.com",
  plan: 5,
  memberSince: "Diciembre 2024",
};

const Profile = () => {
  const { pricing } = useGoogleSheets();
  const currentPlan = pricing.find(p => p.services === mockUser.plan);

  const menuItems = [
    { icon: CreditCard, label: "Cambiar Plan", href: "/planes", description: `Plan actual: ${mockUser.plan} servicios` },
    { icon: Settings, label: "Configuración", href: "/configuracion", description: "Preferencias de la cuenta" },
  ];

  return (
    <MainLayout>
      <div className="container mx-auto px-4 md:px-6 py-8 max-w-2xl">
        {/* Profile Header */}
        <div className="bg-card border border-border rounded-2xl p-6 mb-6 animate-fade-in">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-foreground">
                {mockUser.email}
              </h1>
              <p className="text-sm text-muted-foreground">
                Miembro desde {mockUser.memberSince}
              </p>
            </div>
          </div>
        </div>

        {/* Current Plan */}
        <div className="bg-card border border-border rounded-2xl p-6 mb-6 animate-slide-up">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Tu Suscripción
          </h2>
          
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-2xl font-bold text-foreground">
                Plan {mockUser.plan} Servicios
              </div>
              <p className="text-muted-foreground">
                {currentPlan?.price ? `€${currentPlan.price}/mes` : ""}
              </p>
            </div>
            <div className="px-3 py-1 bg-success/20 text-success text-sm font-medium rounded-full">
              Activo
            </div>
          </div>

          <Link
            to="/planes"
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors"
          >
            Cambiar Plan
          </Link>
        </div>

        {/* Menu Items */}
        <div className="bg-card border border-border rounded-2xl overflow-hidden mb-6 animate-slide-up" style={{ animationDelay: "100ms" }}>
          {menuItems.map((item, index) => (
            <Link
              key={item.label}
              to={item.href}
              className={`flex items-center gap-4 p-4 hover:bg-secondary/50 transition-colors ${
                index < menuItems.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center">
                <item.icon className="w-5 h-5 text-foreground" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-foreground">{item.label}</div>
                <div className="text-sm text-muted-foreground">{item.description}</div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </Link>
          ))}
        </div>

        {/* Logout Button */}
        <button
          onClick={() => {
            // TODO: Implement logout when auth is ready
            console.log("Logout clicked");
          }}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-destructive/10 text-destructive rounded-xl font-medium hover:bg-destructive/20 transition-colors animate-slide-up"
          style={{ animationDelay: "150ms" }}
        >
          <LogOut className="w-5 h-5" />
          Cerrar Sesión
        </button>
      </div>
    </MainLayout>
  );
};

export default Profile;