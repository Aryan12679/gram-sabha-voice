import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { CategoryIcon } from "@/components/shared/CategoryIcon";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { 
  FileText, Clock, AlertTriangle, ThumbsUp, Play, MapPin, 
  User, CheckCircle, Loader2, Upload, Lightbulb, Star, TrendingUp 
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { toast } from "@/hooks/use-toast";

type Category = "water" | "electricity" | "roads" | "health" | "sanitation" | "education" | "agriculture" | "other";
type Status = "pending" | "assigned" | "inProgress" | "resolved";

interface Complaint {
  id: string;
  title: string;
  titleHi: string;
  category: Category;
  status: Status;
  priority: "high" | "medium" | "low";
  votes: number;
  citizen: string;
  village: string;
  date: string;
  description: string;
  hasAudio: boolean;
  emotion: string;
}

const OfficerDashboard = () => {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [isUpdating, setIsUpdating] = useState(false);

  const complaints: Complaint[] = [
    { 
      id: "GRV-001", title: "Water pipeline burst", titleHi: "पानी की पाइपलाइन फटी", 
      category: "water", status: "pending", priority: "high", votes: 45, 
      citizen: "Ramesh Kumar", village: "Rampur", date: "2 hours ago",
      description: "Major water pipeline burst near village center causing flooding and water wastage",
      hasAudio: true, emotion: "urgent"
    },
    { 
      id: "GRV-002", title: "Street lights not working", titleHi: "स्ट्रीट लाइट काम नहीं कर रही", 
      category: "electricity", status: "assigned", priority: "medium", votes: 32,
      citizen: "Sunita Devi", village: "Krishnanagar", date: "5 hours ago",
      description: "All 8 street lights on main road have been non-functional for 3 days",
      hasAudio: true, emotion: "concerned"
    },
    { 
      id: "GRV-003", title: "Road damaged by rain", titleHi: "बारिश से सड़क क्षतिग्रस्त", 
      category: "roads", status: "inProgress", priority: "medium", votes: 67,
      citizen: "Mohan Singh", village: "Sundarpur", date: "1 day ago",
      description: "Heavy potholes making road dangerous for vehicles and pedestrians",
      hasAudio: false, emotion: "frustrated"
    },
    { 
      id: "GRV-004", title: "PHC medicine shortage", titleHi: "PHC में दवाइयों की कमी", 
      category: "health", status: "pending", priority: "high", votes: 89,
      citizen: "Geeta Sharma", village: "Mohanpur", date: "3 hours ago",
      description: "Primary Health Center has run out of essential medicines including fever and pain relief",
      hasAudio: true, emotion: "panic"
    },
  ];

  const aiSuggestions = [
    "Deploy water tankers immediately for affected households",
    "Contact PWD department for emergency repair team",
    "Coordinate with electricity board for backup supply",
    "Arrange temporary medical camp at nearby school"
  ];

  const filteredComplaints = statusFilter === "all" 
    ? complaints 
    : complaints.filter(c => c.status === statusFilter);

  const handleStatusUpdate = async (newStatus: Status) => {
    if (!selectedComplaint) return;
    setIsUpdating(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsUpdating(false);
    toast({ title: "Status Updated", description: `Complaint ${selectedComplaint.id} is now ${newStatus}` });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-emergency text-white";
      case "medium": return "bg-warning text-warning-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              {language === "hi" ? `नमस्ते, ${user?.nameHi || "अधिकारी"}` : `Hello, ${user?.name || "Officer"}`}
            </h1>
            <p className="text-muted-foreground">{user?.department || "Water Supply Department"}</p>
          </div>
          <div className="flex gap-4">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filter Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="assigned">Assigned</SelectItem>
                <SelectItem value="inProgress">In Progress</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Pending", value: complaints.filter(c => c.status === "pending").length, icon: Clock, color: "text-warning" },
            { label: "In Progress", value: complaints.filter(c => c.status === "inProgress").length, icon: Loader2, color: "text-primary" },
            { label: "Resolved Today", value: 8, icon: CheckCircle, color: "text-success" },
            { label: "Emergencies", value: complaints.filter(c => c.priority === "high").length, icon: AlertTriangle, color: "text-emergency" },
          ].map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-4 flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg bg-muted flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Complaints List */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Live Complaint Feed
            </h2>

            {filteredComplaints.map((complaint) => (
              <Card 
                key={complaint.id}
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  selectedComplaint?.id === complaint.id ? 'ring-2 ring-primary' : ''
                } ${complaint.priority === 'high' ? 'border-l-4 border-l-emergency' : ''}`}
                onClick={() => setSelectedComplaint(complaint)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <CategoryIcon category={complaint.category} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-xs font-mono text-muted-foreground">{complaint.id}</span>
                        <Badge className={getPriorityColor(complaint.priority)}>
                          {complaint.priority}
                        </Badge>
                        <StatusBadge status={complaint.status} size="sm" />
                        {complaint.hasAudio && (
                          <Badge variant="outline" className="gap-1">
                            <Play className="w-3 h-3" /> Audio
                          </Badge>
                        )}
                      </div>
                      <h3 className="font-semibold text-foreground">
                        {language === "hi" ? complaint.titleHi : complaint.title}
                      </h3>
                      <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {complaint.citizen}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {complaint.village}
                        </span>
                        <span className="flex items-center gap-1">
                          <ThumbsUp className="w-3 h-3" />
                          {complaint.votes}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">{complaint.date}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Detail Panel */}
          <div className="space-y-4">
            {selectedComplaint ? (
              <>
                {/* Complaint Details */}
                <Card>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">{selectedComplaint.id}</Badge>
                      <Badge className={getPriorityColor(selectedComplaint.priority)}>
                        {selectedComplaint.priority}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg mt-2">
                      {language === "hi" ? selectedComplaint.titleHi : selectedComplaint.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      {selectedComplaint.description}
                    </p>

                    {selectedComplaint.hasAudio && (
                      <Button variant="outline" className="w-full gap-2">
                        <Play className="w-4 h-4" />
                        Play Voice Recording
                      </Button>
                    )}

                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-muted-foreground">Emotion Detected:</span>
                      <Badge className={
                        selectedComplaint.emotion === "panic" || selectedComplaint.emotion === "urgent"
                          ? "bg-emergency"
                          : "bg-primary"
                      }>
                        {selectedComplaint.emotion}
                      </Badge>
                    </div>

                    {/* Status Update */}
                    <div className="pt-4 border-t space-y-3">
                      <label className="text-sm font-medium">Update Status</label>
                      <Select onValueChange={(v) => handleStatusUpdate(v as Status)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select new status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="assigned">Mark Assigned</SelectItem>
                          <SelectItem value="inProgress">Mark In Progress</SelectItem>
                          <SelectItem value="resolved">Mark Resolved</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Resolution Proof */}
                    <div className="border-2 border-dashed rounded-lg p-4 text-center">
                      <Upload className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Upload resolution proof</p>
                    </div>

                    {/* Notes */}
                    <div>
                      <label className="text-sm font-medium mb-2 block">Add Notes</label>
                      <Textarea placeholder="Add resolution notes..." rows={2} />
                    </div>
                  </CardContent>
                </Card>

                {/* AI Suggestions */}
                <Card className="border-primary/30 bg-primary/5">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <Lightbulb className="w-4 h-4 text-primary" />
                      AI Suggestions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {aiSuggestions.slice(0, 2).map((suggestion, index) => (
                        <li key={index} className="text-sm flex items-start gap-2">
                          <span className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center flex-shrink-0 text-xs">
                            {index + 1}
                          </span>
                          {suggestion}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card className="border-dashed">
                <CardContent className="py-12 text-center">
                  <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Select a complaint to view details</p>
                </CardContent>
              </Card>
            )}

            {/* Performance Card */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-success" />
                  Your Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Resolution Rate</span>
                    <span className="font-medium">87%</span>
                  </div>
                  <Progress value={87} className="h-2" />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Avg. Resolution Time</span>
                  <span className="font-medium text-success">3.2 hrs</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Citizen Rating</span>
                  <span className="font-medium flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    4.6/5
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default OfficerDashboard;