import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Phone, Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export function FloatingActions() {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* Toll Free Number */}
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            size="icon"
            variant="outline"
            className="w-12 h-12 rounded-full shadow-lg bg-background hover:bg-secondary"
            onClick={() => window.location.href = "tel:1800123456"}
          >
            <Phone className="w-5 h-5 text-success" />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="left">
          <p>Toll Free: 1800-123-456</p>
        </TooltipContent>
      </Tooltip>

      {/* Quick Voice Complaint */}
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            size="icon"
            className="w-14 h-14 rounded-full shadow-elegant bg-gradient-primary hover:opacity-90 animate-pulse-ring"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={() => navigate("/citizen")}
          >
            <Mic className={`w-6 h-6 text-white transition-transform ${isHovered ? 'scale-110' : ''}`} />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="left">
          <p>Quick Voice Complaint</p>
        </TooltipContent>
      </Tooltip>
    </div>
  );
}