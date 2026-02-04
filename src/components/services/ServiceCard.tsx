import { ExternalLink } from "lucide-react";
import { StreamingService } from "@/hooks/useGoogleSheets";

interface ServiceCardProps {
  service: StreamingService;
  isActive?: boolean;
  onToggle?: () => void;
  showActions?: boolean;
}

export function ServiceCard({ service, isActive, onToggle, showActions = false }: ServiceCardProps) {
  return (
    <div className="service-card group">
      <div className="aspect-video relative bg-secondary/50 flex items-center justify-center p-6">
        <img
          src={service.logo}
          alt={`${service.name} logo`}
          className="max-h-12 max-w-full object-contain filter brightness-0 invert opacity-80 group-hover:opacity-100 transition-opacity"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(service.name)}&background=random&size=200`;
          }}
        />
        {isActive && (
          <div className="absolute top-2 right-2 w-3 h-3 bg-success rounded-full" />
        )}
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-foreground mb-1">{service.name}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2">{service.description}</p>
        
        {showActions && (
          <div className="mt-4 flex gap-2">
            <a
              href={service.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Abrir
            </a>
            {onToggle && (
              <button
                onClick={onToggle}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-destructive/20 text-destructive hover:bg-destructive/30"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {isActive ? "Quitar" : "Añadir"}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}