import { useEffect, useState } from "react";
import { AlertTriangle, Droplets, Zap, ThermometerSun } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface Alert {
  id: string;
  type: "flood" | "power" | "heat" | "general";
  message: string;
  messageHi: string;
  severity: "high" | "medium" | "low";
}

export function AlertBanner() {
  const { language } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);

  const alerts: Alert[] = [
    {
      id: "1",
      type: "flood",
      message: "Flood risk detected in Rampur, Sundarpur villages - Next 48 hours",
      messageHi: "रामपुर, सुंदरपुर गांवों में बाढ़ का खतरा - अगले 48 घंटे",
      severity: "high"
    },
    {
      id: "2",
      type: "power",
      message: "Power failure probability high in Block A - Scheduled maintenance",
      messageHi: "ब्लॉक A में बिजली गुल होने की संभावना - अनुसूचित रखरखाव",
      severity: "medium"
    },
    {
      id: "3",
      type: "heat",
      message: "Heat wave warning: Temperature may exceed 44°C tomorrow",
      messageHi: "लू की चेतावनी: कल तापमान 44°C से अधिक हो सकता है",
      severity: "medium"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % alerts.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [alerts.length]);

  const currentAlert = alerts[currentIndex];

  const getIcon = (type: string) => {
    switch (type) {
      case "flood": return Droplets;
      case "power": return Zap;
      case "heat": return ThermometerSun;
      default: return AlertTriangle;
    }
  };

  const getSeverityClass = (severity: string) => {
    switch (severity) {
      case "high": return "bg-emergency/10 border-emergency text-emergency";
      case "medium": return "bg-warning/10 border-warning text-warning";
      default: return "bg-primary/10 border-primary text-primary";
    }
  };

  const Icon = getIcon(currentAlert.type);

  return (
    <div className={`border rounded-lg p-3 flex items-center gap-3 transition-all ${getSeverityClass(currentAlert.severity)}`}>
      <div className="flex-shrink-0">
        <Icon className="w-5 h-5 animate-pulse" />
      </div>
      <p className="text-sm font-medium flex-1">
        {language === "hi" ? currentAlert.messageHi : currentAlert.message}
      </p>
      <div className="flex gap-1">
        {alerts.map((_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full transition-all ${
              i === currentIndex ? 'bg-current' : 'bg-current/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
}