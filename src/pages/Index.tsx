import { Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { VoiceRecorder } from "@/components/shared/VoiceRecorder";
import { LiveCounter } from "@/components/shared/LiveCounter";
import { AlertBanner } from "@/components/shared/AlertBanner";
import { CategoryIcon } from "@/components/shared/CategoryIcon";
import { useLanguage } from "@/contexts/LanguageContext";
import { FileText, Search, MapPin, Clock, ThumbsUp, CheckCircle, Mic, Users, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Index = () => {
  const { t, language } = useLanguage();

  const recentlyResolved = [
    { id: "GRV-234", issue: "Water pipeline repaired", issueHi: "पानी की पाइपलाइन ठीक हुई", village: "Rampur", time: "2 hours ago" },
    { id: "GRV-231", issue: "Street lights fixed", issueHi: "स्ट्रीट लाइट ठीक हुई", village: "Sundarpur", time: "5 hours ago" },
    { id: "GRV-228", issue: "Road pothole filled", issueHi: "सड़क का गड्ढा भरा गया", village: "Mohanpur", time: "1 day ago" },
  ];

  const categories = [
    { key: "water", label: t("water") },
    { key: "electricity", label: t("electricity") },
    { key: "roads", label: t("roads") },
    { key: "health", label: t("health") },
    { key: "sanitation", label: t("sanitation") },
    { key: "education", label: t("education") },
  ] as const;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <FloatingActions />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-10" />
        <div className="container mx-auto px-4 py-12 md:py-20 relative">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
              <span className="text-primary">{t("taglineHi")}</span>
              <br />
              <span className="text-foreground">{t("taglineEn")}</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              {t("heroSubtitle")}
            </p>

            <div className="mb-8">
              <VoiceRecorder onTranscript={(text, emotion, category) => console.log("Transcript:", text, emotion, category)} />
            </div>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <Link to="/citizen">
                <Button size="lg" className="bg-gradient-primary hover:opacity-90 gap-2 text-base">
                  <FileText className="w-5 h-5" />
                  {t("registerComplaint")}
                </Button>
              </Link>
              <Link to="/citizen">
                <Button size="lg" variant="outline" className="gap-2 text-base">
                  <Search className="w-5 h-5" />
                  {t("trackComplaint")}
                </Button>
              </Link>
              <Link to="/map">
                <Button size="lg" variant="secondary" className="gap-2 text-base">
                  <MapPin className="w-5 h-5" />
                  {t("viewLiveIssues")}
                </Button>
              </Link>
            </div>

            <div className="max-w-2xl mx-auto">
              <AlertBanner />
            </div>
          </div>
        </div>
      </section>

      {/* Live Counters */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <LiveCounter icon={FileText} value={147} label={t("complaintsToday")} color="primary" />
            <LiveCounter icon={CheckCircle} value={89} label={t("resolvedToday")} color="success" />
            <LiveCounter icon={Zap} value={12} label={t("emergencies")} color="emergency" />
            <LiveCounter icon={Users} value={34} label={t("activeOfficers")} color="warning" />
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-8 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <div className="text-center">
              <div className="flex items-center gap-2 justify-center text-success">
                <Clock className="w-5 h-5" />
                <span className="text-2xl font-bold">4.2 hrs</span>
              </div>
              <p className="text-sm text-muted-foreground">{t("avgResolutionTime")}</p>
            </div>
            <div className="text-center">
              <div className="flex items-center gap-2 justify-center text-primary">
                <ThumbsUp className="w-5 h-5" />
                <span className="text-2xl font-bold">92%</span>
              </div>
              <p className="text-sm text-muted-foreground">{t("citizenSatisfaction")}</p>
            </div>
            <div className="text-center">
              <div className="flex items-center gap-2 justify-center text-secondary-foreground">
                <Shield className="w-5 h-5" />
                <span className="text-2xl font-bold">100%</span>
              </div>
              <p className="text-sm text-muted-foreground">Transparent</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recently Resolved */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">{t("recentlyResolved")}</h2>
          <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {recentlyResolved.map((item) => (
              <Card key={item.id} className="bg-success/5 border-success/20">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-xs font-mono text-muted-foreground">{item.id}</span>
                    <CheckCircle className="w-4 h-4 text-success" />
                  </div>
                  <p className="font-medium text-foreground mb-1">
                    {language === "hi" ? item.issueHi : item.issue}
                  </p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{item.village}</span>
                    <span>{item.time}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Categories</h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4 max-w-3xl mx-auto">
            {categories.map((cat) => (
              <Link 
                key={cat.key} 
                to="/map"
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-card border border-border hover:border-primary hover:shadow-md transition-all"
              >
                <CategoryIcon category={cat.key} size="lg" />
                <span className="text-sm font-medium text-foreground">{cat.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">{t("howItWorks")}</h2>
          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { step: 1, icon: Mic, title: "Speak", titleHi: "बोलें", desc: "Record your complaint" },
              { step: 2, icon: Zap, title: "AI Processes", titleHi: "AI प्रोसेस", desc: "AI categorizes" },
              { step: 3, icon: Users, title: "Assigned", titleHi: "सौंपा", desc: "Officer assigned" },
              { step: 4, icon: CheckCircle, title: "Resolved", titleHi: "हल", desc: "Track till done" }
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="relative inline-flex mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-secondary text-secondary-foreground text-sm font-bold flex items-center justify-center">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-semibold text-foreground mb-1">
                  {language === "hi" ? item.titleHi : item.title}
                </h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            {t("tollFree")}: <span className="font-semibold">1800-123-456</span>
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            © 2024 Smart Village Grievance System - Government of India Initiative
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;