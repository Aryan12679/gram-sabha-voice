import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { useLanguage } from "@/contexts/LanguageContext";
import { AlertTriangle, Droplets, Zap, ThermometerSun, Wind, TrendingUp, MapPin, Clock, Shield } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const Disaster = () => {
  const { t } = useLanguage();
  const [selectedRisk, setSelectedRisk] = useState<string | null>(null);

  const predictedRisks = [
    {
      id: "flood",
      type: "Flood",
      typeHi: "बाढ़",
      icon: Droplets,
      probability: 78,
      severity: "high",
      affectedVillages: ["Rampur", "Krishnanagar", "Sundarpur"],
      expectedTime: "Next 48 hours",
      description: "Heavy rainfall predicted. River water levels rising rapidly.",
      descriptionHi: "भारी बारिश की संभावना। नदी का जल स्तर तेजी से बढ़ रहा है।",
      precautions: [
        "Move to higher ground",
        "Store drinking water",
        "Keep emergency kit ready",
        "Avoid crossing rivers"
      ]
    },
    {
      id: "power",
      type: "Power Failure",
      typeHi: "बिजली गुल",
      icon: Zap,
      probability: 65,
      severity: "medium",
      affectedVillages: ["Mohanpur", "Lakshmipur"],
      expectedTime: "Next 24 hours",
      description: "Transformer overload detected. Scheduled maintenance required.",
      descriptionHi: "ट्रांसफॉर्मर ओवरलोड का पता चला। रखरखाव आवश्यक है।",
      precautions: [
        "Charge mobile phones",
        "Keep torches ready",
        "Unplug sensitive electronics"
      ]
    },
    {
      id: "heatwave",
      type: "Heat Wave",
      typeHi: "लू",
      icon: ThermometerSun,
      probability: 45,
      severity: "medium",
      affectedVillages: ["All district villages"],
      expectedTime: "Next 3 days",
      description: "Temperature expected to exceed 44°C. Health advisory issued.",
      descriptionHi: "तापमान 44°C से अधिक होने की संभावना। स्वास्थ्य सलाह जारी।",
      precautions: [
        "Stay indoors during peak hours",
        "Drink plenty of water",
        "Avoid strenuous work",
        "Check on elderly neighbors"
      ]
    },
    {
      id: "storm",
      type: "Storm",
      typeHi: "तूफान",
      icon: Wind,
      probability: 32,
      severity: "low",
      affectedVillages: ["Coastal villages"],
      expectedTime: "Next 5 days",
      description: "Low pressure system forming. May intensify into storm.",
      descriptionHi: "निम्न दबाव प्रणाली बन रही है। तूफान में बदल सकती है।",
      precautions: [
        "Secure loose objects",
        "Stock emergency supplies",
        "Monitor weather updates"
      ]
    }
  ];

  const historicalData = [
    { year: 2024, floods: 3, powerFailures: 12, heatwaves: 2, storms: 1 },
    { year: 2023, floods: 5, powerFailures: 18, heatwaves: 4, storms: 2 },
    { year: 2022, floods: 2, powerFailures: 8, heatwaves: 3, storms: 0 },
    { year: 2021, floods: 4, powerFailures: 15, heatwaves: 5, storms: 3 }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "bg-emergency text-white";
      case "medium": return "bg-warning text-warning-foreground";
      case "low": return "bg-success text-white";
      default: return "bg-muted";
    }
  };

  const selectedRiskData = predictedRisks.find(r => r.id === selectedRisk);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <FloatingActions />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-emergency/10 text-emergency px-4 py-2 rounded-full mb-4">
            <AlertTriangle className="w-5 h-5" />
            <span className="font-semibold">{t("earlyWarning")}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            {t("disasterAlerts")}
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            AI-powered predictive disaster monitoring system for rural safety
          </p>
        </div>

        {/* Current Alerts Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Active Alerts", value: "3", color: "text-emergency" },
            { label: "Villages at Risk", value: "8", color: "text-warning" },
            { label: "Evacuations", value: "0", color: "text-success" },
            { label: "Last Updated", value: "2 min ago", color: "text-muted-foreground" }
          ].map((stat, index) => (
            <Card key={index} className="text-center">
              <CardContent className="pt-6">
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Predicted Risks List */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              AI Predicted Risks
            </h2>

            {predictedRisks.map((risk) => (
              <Card 
                key={risk.id}
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  selectedRisk === risk.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedRisk(risk.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl ${
                      risk.severity === 'high' ? 'bg-emergency/10 text-emergency' :
                      risk.severity === 'medium' ? 'bg-warning/10 text-warning' :
                      'bg-success/10 text-success'
                    }`}>
                      <risk.icon className="w-6 h-6" />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-foreground">
                          {risk.type} / {risk.typeHi}
                        </h3>
                        <Badge className={getSeverityColor(risk.severity)}>
                          {risk.severity.toUpperCase()}
                        </Badge>
                      </div>

                      <p className="text-sm text-muted-foreground mb-3">
                        {risk.description}
                      </p>

                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          {risk.expectedTime}
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          {risk.affectedVillages.length} villages
                        </div>
                      </div>

                      <div className="mt-3">
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-muted-foreground">Risk Probability</span>
                          <span className="font-medium">{risk.probability}%</span>
                        </div>
                        <Progress 
                          value={risk.probability} 
                          className={`h-2 ${
                            risk.probability > 60 ? '[&>div]:bg-emergency' :
                            risk.probability > 40 ? '[&>div]:bg-warning' :
                            '[&>div]:bg-success'
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Detail Panel */}
          <div className="space-y-4">
            {selectedRiskData ? (
              <>
                <Card className="border-2 border-primary">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-primary" />
                      Safety Precautions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {selectedRiskData.precautions.map((precaution, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm">
                          <div className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                            {index + 1}
                          </div>
                          {precaution}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Affected Villages</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {selectedRiskData.affectedVillages.map((village, index) => (
                        <Badge key={index} variant="outline">
                          {village}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card className="border-dashed">
                <CardContent className="py-12 text-center">
                  <AlertTriangle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Select a risk to view details and safety precautions
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Historical Trends */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Historical Disaster Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {historicalData.slice(0, 3).map((year) => (
                    <div key={year.year} className="flex items-center justify-between text-sm">
                      <span className="font-medium">{year.year}</span>
                      <div className="flex gap-3 text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Droplets className="w-3 h-3 text-blue-500" />
                          {year.floods}
                        </span>
                        <span className="flex items-center gap-1">
                          <Zap className="w-3 h-3 text-yellow-500" />
                          {year.powerFailures}
                        </span>
                        <span className="flex items-center gap-1">
                          <ThermometerSun className="w-3 h-3 text-orange-500" />
                          {year.heatwaves}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Disaster;