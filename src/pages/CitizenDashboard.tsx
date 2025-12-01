import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { VoiceRecorder } from "@/components/shared/VoiceRecorder";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { CategoryIcon } from "@/components/shared/CategoryIcon";
import { AlertBanner } from "@/components/shared/AlertBanner";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { FileText, Search, ThumbsUp, Clock, MapPin, Upload, Star, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";

type Category = "water" | "electricity" | "roads" | "health" | "sanitation" | "education" | "agriculture" | "other";
type Status = "pending" | "assigned" | "inProgress" | "resolved";

interface Complaint {
  id: string;
  title: string;
  titleHi: string;
  category: Category;
  status: Status;
  date: string;
  officer?: string;
  eta?: string;
}

const CitizenDashboard = () => {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [transcript, setTranscript] = useState("");
  const [detectedEmotion, setDetectedEmotion] = useState("");
  const [detectedCategory, setDetectedCategory] = useState<Category | "">("");

  const myComplaints: Complaint[] = [
    { id: "GRV-001", title: "Water supply disrupted", titleHi: "पानी की सप्लाई बाधित", category: "water", status: "inProgress", date: "2024-01-15", officer: "Suresh Singh", eta: "2 hours" },
    { id: "GRV-002", title: "Street light not working", titleHi: "स्ट्रीट लाइट काम नहीं कर रही", category: "electricity", status: "assigned", date: "2024-01-14", officer: "Rajesh Kumar" },
    { id: "GRV-003", title: "Road pothole", titleHi: "सड़क में गड्ढा", category: "roads", status: "pending", date: "2024-01-13" },
    { id: "GRV-004", title: "PHC medicine shortage", titleHi: "PHC में दवाइयों की कमी", category: "health", status: "resolved", date: "2024-01-10" },
  ];

  const communityIssues = [
    { id: "COM-001", title: "Main road needs repair", titleHi: "मुख्य सड़क की मरम्मत जरूरी", category: "roads" as Category, votes: 156, village: "Rampur" },
    { id: "COM-002", title: "PHC needs more staff", titleHi: "PHC में अधिक स्टाफ चाहिए", category: "health" as Category, votes: 89, village: "District-wide" },
    { id: "COM-003", title: "School building repair", titleHi: "स्कूल भवन की मरम्मत", category: "education" as Category, votes: 67, village: "Sundarpur" },
  ];

  const handleTranscript = (text: string, emotion: string, category: string) => {
    setTranscript(text);
    setDetectedEmotion(emotion);
    setDetectedCategory(category as Category);
    toast({ title: "Voice recorded", description: "AI has analyzed your complaint" });
  };

  const handleSubmitComplaint = () => {
    toast({ title: "Complaint Submitted", description: "Your complaint ID: GRV-005" });
    setTranscript("");
    setDetectedEmotion("");
    setDetectedCategory("");
  };

  const filteredComplaints = myComplaints.filter(c => 
    c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <FloatingActions />

      <main className="container mx-auto px-4 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            {language === "hi" ? `नमस्ते, ${user?.nameHi || "नागरिक"}` : `Hello, ${user?.name || "Citizen"}`}
          </h1>
          <p className="text-muted-foreground">{user?.village || "Your Village"}</p>
        </div>

        {/* Alert Banner */}
        <div className="mb-6">
          <AlertBanner />
        </div>

        <Tabs defaultValue="complaints" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
            <TabsTrigger value="complaints">{t("myComplaints")}</TabsTrigger>
            <TabsTrigger value="new">{t("newComplaint")}</TabsTrigger>
            <TabsTrigger value="community">{t("communityVoting")}</TabsTrigger>
          </TabsList>

          {/* My Complaints Tab */}
          <TabsContent value="complaints" className="space-y-4">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by ID or title..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            <div className="grid gap-4">
              {filteredComplaints.map((complaint) => (
                <Card key={complaint.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <CategoryIcon category={complaint.category} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono text-muted-foreground">{complaint.id}</span>
                          <StatusBadge status={complaint.status} size="sm" />
                        </div>
                        <h3 className="font-semibold text-foreground truncate">
                          {language === "hi" ? complaint.titleHi : complaint.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {complaint.date}
                          </span>
                          {complaint.officer && (
                            <span className="flex items-center gap-1">
                              <Star className="w-3 h-3" />
                              {complaint.officer}
                            </span>
                          )}
                          {complaint.eta && (
                            <Badge variant="outline" className="text-success border-success">
                              ETA: {complaint.eta}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* New Complaint Tab */}
          <TabsContent value="new" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  {t("registerComplaint")}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Voice Recorder */}
                <div className="text-center py-6 bg-muted/30 rounded-xl">
                  <VoiceRecorder onTranscript={handleTranscript} size="md" />
                </div>

                {/* AI Detection Results */}
                {transcript && (
                  <div className="space-y-4 p-4 bg-primary/5 rounded-xl border border-primary/20">
                    <h4 className="font-semibold text-foreground">AI Analysis</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Detected Emotion</p>
                        <Badge className={
                          detectedEmotion === "urgent" || detectedEmotion === "frustrated" 
                            ? "bg-emergency" 
                            : "bg-primary"
                        }>
                          {detectedEmotion}
                        </Badge>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Detected Category</p>
                        <div className="flex items-center gap-2">
                          {detectedCategory && <CategoryIcon category={detectedCategory} size="sm" />}
                          <span className="capitalize">{detectedCategory}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Transcript / Manual Input */}
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    Complaint Description
                  </label>
                  <Textarea
                    value={transcript}
                    onChange={(e) => setTranscript(e.target.value)}
                    placeholder="Describe your issue or use voice recording..."
                    rows={4}
                  />
                </div>

                {/* Location */}
                <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                  <MapPin className="w-5 h-5 text-primary" />
                  <div>
                    <p className="text-sm font-medium">Location Detected</p>
                    <p className="text-xs text-muted-foreground">{user?.village || "Rampur"}, Block A</p>
                  </div>
                </div>

                {/* Upload */}
                <div className="border-2 border-dashed border-border rounded-xl p-6 text-center">
                  <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">
                    Upload photos, videos, or audio as proof
                  </p>
                  <Button variant="outline" size="sm" className="mt-2">
                    Choose Files
                  </Button>
                </div>

                {/* Emergency Warning */}
                {(detectedEmotion === "urgent" || detectedEmotion === "frustrated") && (
                  <div className="flex items-center gap-3 p-4 bg-emergency/10 rounded-lg border border-emergency/30">
                    <AlertTriangle className="w-5 h-5 text-emergency" />
                    <div>
                      <p className="font-medium text-emergency">Emergency Detected</p>
                      <p className="text-sm text-muted-foreground">
                        This complaint will be marked as high priority
                      </p>
                    </div>
                  </div>
                )}

                <Button 
                  className="w-full bg-gradient-primary" 
                  size="lg"
                  onClick={handleSubmitComplaint}
                  disabled={!transcript}
                >
                  Submit Complaint
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Community Voting Tab */}
          <TabsContent value="community" className="space-y-4">
            <p className="text-muted-foreground">
              Support important issues in your community. Higher votes = Higher priority.
            </p>
            
            {communityIssues.map((issue) => (
              <Card key={issue.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <CategoryIcon category={issue.category} />
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground">
                        {language === "hi" ? issue.titleHi : issue.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{issue.village}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-primary">{issue.votes}</p>
                        <p className="text-xs text-muted-foreground">votes</p>
                      </div>
                      <Button size="sm" variant="outline" className="gap-1">
                        <ThumbsUp className="w-4 h-4" />
                        Vote
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default CitizenDashboard;