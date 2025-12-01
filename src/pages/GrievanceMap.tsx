import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { useLanguage } from "@/contexts/LanguageContext";
import { CategoryIcon } from "@/components/shared/CategoryIcon";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { MapPin, Filter, ThumbsUp, Clock, AlertTriangle, Eye, Layers } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

type Category = "water" | "electricity" | "roads" | "health" | "sanitation" | "education" | "agriculture" | "other";
type Status = "pending" | "assigned" | "inProgress" | "resolved";

interface Complaint {
  id: string;
  title: string;
  titleHi: string;
  category: Category;
  status: Status;
  votes: number;
  location: { lat: number; lng: number; village: string };
  createdAt: string;
  description: string;
  isEmergency: boolean;
}

const GrievanceMap = () => {
  const { t, language } = useLanguage();
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const [filters, setFilters] = useState<Category[]>([]);
  const [showDisasterOverlay, setShowDisasterOverlay] = useState(false);

  const complaints: Complaint[] = [
    {
      id: "GRV-001",
      title: "Water pipeline burst",
      titleHi: "पानी की पाइपलाइन फटी",
      category: "water",
      status: "pending",
      votes: 45,
      location: { lat: 26.8, lng: 80.9, village: "Rampur" },
      createdAt: "2 hours ago",
      description: "Major water pipeline burst near village center causing flooding",
      isEmergency: true
    },
    {
      id: "GRV-002",
      title: "Street lights not working",
      titleHi: "स्ट्रीट लाइट काम नहीं कर रही",
      category: "electricity",
      status: "assigned",
      votes: 32,
      location: { lat: 26.82, lng: 80.92, village: "Krishnanagar" },
      createdAt: "5 hours ago",
      description: "All street lights on main road have been non-functional for 3 days",
      isEmergency: false
    },
    {
      id: "GRV-003",
      title: "Road damaged by rain",
      titleHi: "बारिश से सड़क क्षतिग्रस्त",
      category: "roads",
      status: "inProgress",
      votes: 67,
      location: { lat: 26.78, lng: 80.88, village: "Sundarpur" },
      createdAt: "1 day ago",
      description: "Heavy potholes making road dangerous for vehicles and pedestrians",
      isEmergency: false
    },
    {
      id: "GRV-004",
      title: "PHC medicine shortage",
      titleHi: "PHC में दवाइयों की कमी",
      category: "health",
      status: "pending",
      votes: 89,
      location: { lat: 26.85, lng: 80.95, village: "Mohanpur" },
      createdAt: "3 hours ago",
      description: "Primary Health Center has run out of essential medicines",
      isEmergency: true
    },
    {
      id: "GRV-005",
      title: "Garbage not collected",
      titleHi: "कचरा नहीं उठाया गया",
      category: "sanitation",
      status: "assigned",
      votes: 23,
      location: { lat: 26.79, lng: 80.91, village: "Lakshmipur" },
      createdAt: "12 hours ago",
      description: "Garbage pile-up in residential area for over a week",
      isEmergency: false
    },
    {
      id: "GRV-006",
      title: "School roof leaking",
      titleHi: "स्कूल की छत से पानी टपक रहा",
      category: "education",
      status: "pending",
      votes: 41,
      location: { lat: 26.83, lng: 80.87, village: "Ganeshpur" },
      createdAt: "2 days ago",
      description: "Government school roof damaged, classes affected during rain",
      isEmergency: false
    }
  ];

  const categories: Category[] = ["water", "electricity", "roads", "health", "sanitation", "education", "agriculture", "other"];

  const filteredComplaints = filters.length > 0 
    ? complaints.filter(c => filters.includes(c.category))
    : complaints;

  const toggleFilter = (category: Category) => {
    setFilters(prev => 
      prev.includes(category) 
        ? prev.filter(f => f !== category)
        : [...prev, category]
    );
  };

  const getHeatIntensity = (votes: number, isEmergency: boolean) => {
    if (isEmergency) return "bg-emergency/80";
    if (votes > 60) return "bg-emergency/60";
    if (votes > 30) return "bg-warning/60";
    return "bg-primary/40";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <FloatingActions />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground flex items-center gap-2">
              <MapPin className="w-7 h-7 text-primary" />
              {t("liveMap")}
            </h1>
            <p className="text-muted-foreground">
              Real-time visualization of village grievances
            </p>
          </div>

          <div className="flex gap-2">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Filter className="w-4 h-4" />
                  Filters
                  {filters.length > 0 && (
                    <Badge className="ml-1">{filters.length}</Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Filter by Category</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-4">
                  {categories.map((category) => (
                    <label key={category} className="flex items-center gap-3 cursor-pointer">
                      <Checkbox
                        checked={filters.includes(category)}
                        onCheckedChange={() => toggleFilter(category)}
                      />
                      <CategoryIcon category={category} size="sm" />
                      <span className="capitalize">{category}</span>
                    </label>
                  ))}
                </div>
                <Button 
                  variant="outline" 
                  className="w-full mt-6"
                  onClick={() => setFilters([])}
                >
                  Clear All Filters
                </Button>
              </SheetContent>
            </Sheet>

            <Button 
              variant={showDisasterOverlay ? "default" : "outline"}
              className="gap-2"
              onClick={() => setShowDisasterOverlay(!showDisasterOverlay)}
            >
              <Layers className="w-4 h-4" />
              Disaster Layer
            </Button>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Total Issues", value: filteredComplaints.length, color: "text-foreground" },
            { label: "Critical", value: filteredComplaints.filter(c => c.isEmergency).length, color: "text-emergency" },
            { label: "High Voted", value: filteredComplaints.filter(c => c.votes > 50).length, color: "text-warning" },
            { label: "Resolved Today", value: 12, color: "text-success" }
          ].map((stat, index) => (
            <div key={index} className="bg-card rounded-lg p-4 border">
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map Visualization */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden">
              <div className="relative h-[500px] bg-gradient-to-br from-secondary/30 via-background to-primary/10">
                {/* Simulated Map Grid */}
                <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 gap-1 p-4">
                  {Array.from({ length: 36 }).map((_, i) => (
                    <div 
                      key={i} 
                      className="border border-border/30 rounded opacity-30"
                    />
                  ))}
                </div>

                {/* Disaster Overlay */}
                {showDisasterOverlay && (
                  <div className="absolute top-4 right-4 left-4 bg-emergency/90 text-white p-3 rounded-lg animate-pulse">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5" />
                      <span className="font-semibold">Flood Risk Zone Active</span>
                    </div>
                    <p className="text-sm mt-1 opacity-90">
                      3 villages under flood warning
                    </p>
                  </div>
                )}

                {/* Complaint Markers */}
                {filteredComplaints.map((complaint, index) => {
                  const x = 10 + (index * 15) % 80;
                  const y = 15 + (index * 12) % 70;
                  
                  return (
                    <button
                      key={complaint.id}
                      className={`absolute w-10 h-10 rounded-full flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2 transition-all hover:scale-125 ${getHeatIntensity(complaint.votes, complaint.isEmergency)} ${
                        complaint.isEmergency ? 'animate-blink' : ''
                      } ${selectedComplaint?.id === complaint.id ? 'ring-4 ring-primary scale-125' : ''}`}
                      style={{ left: `${x}%`, top: `${y}%` }}
                      onClick={() => setSelectedComplaint(complaint)}
                    >
                      <CategoryIcon category={complaint.category} size="sm" showBackground={false} />
                    </button>
                  );
                })}

                {/* Legend */}
                <div className="absolute bottom-4 left-4 bg-card/95 backdrop-blur-sm rounded-lg p-3 border shadow-lg">
                  <p className="text-xs font-semibold mb-2">Heat Intensity</p>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-emergency/80" />
                      <span className="text-xs">Critical / Emergency</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-warning/60" />
                      <span className="text-xs">High Votes (30+)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-primary/40" />
                      <span className="text-xs">Normal</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Complaint List / Details */}
          <div className="space-y-4">
            {selectedComplaint ? (
              <Card className="border-2 border-primary">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">{selectedComplaint.id}</Badge>
                    <StatusBadge status={selectedComplaint.status} />
                  </div>
                  <CardTitle className="text-lg mt-2">
                    {language === 'hi' ? selectedComplaint.titleHi : selectedComplaint.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4 text-sm">
                    <CategoryIcon category={selectedComplaint.category} size="sm" />
                    <span className="capitalize">{selectedComplaint.category}</span>
                  </div>

                  <p className="text-sm text-muted-foreground">
                    {selectedComplaint.description}
                  </p>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      {selectedComplaint.location.village}
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      {selectedComplaint.createdAt}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t">
                    <div className="flex items-center gap-2">
                      <ThumbsUp className="w-4 h-4 text-primary" />
                      <span className="font-semibold">{selectedComplaint.votes}</span>
                      <span className="text-sm text-muted-foreground">votes</span>
                    </div>
                    <Button size="sm" variant="outline" className="gap-1">
                      <ThumbsUp className="w-3 h-3" />
                      Support
                    </Button>
                  </div>

                  {selectedComplaint.isEmergency && (
                    <div className="bg-emergency/10 text-emergency p-3 rounded-lg flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5" />
                      <span className="text-sm font-medium">Emergency Issue</span>
                    </div>
                  )}

                  <Button className="w-full gap-2" onClick={() => setSelectedComplaint(null)}>
                    <Eye className="w-4 h-4" />
                    View All Issues
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <>
                <h3 className="font-semibold text-foreground">
                  All Issues ({filteredComplaints.length})
                </h3>
                <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                  {filteredComplaints.map((complaint) => (
                    <Card 
                      key={complaint.id}
                      className={`cursor-pointer transition-all hover:shadow-md ${
                        complaint.isEmergency ? 'border-l-4 border-l-emergency' : ''
                      }`}
                      onClick={() => setSelectedComplaint(complaint)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <CategoryIcon category={complaint.category} size="sm" />
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm truncate">
                              {language === 'hi' ? complaint.titleHi : complaint.title}
                            </p>
                            <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                              <span>{complaint.location.village}</span>
                              <span className="flex items-center gap-1">
                                <ThumbsUp className="w-3 h-3" />
                                {complaint.votes}
                              </span>
                            </div>
                          </div>
                          <StatusBadge status={complaint.status} size="sm" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default GrievanceMap;