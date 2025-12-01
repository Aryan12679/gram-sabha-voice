import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { 
  LayoutDashboard, Users, FileText, MapPin, AlertTriangle, Settings,
  TrendingUp, Clock, CheckCircle, Star, ChevronRight, Shield
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const AdminDashboard = () => {
  const { language } = useLanguage();
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState("overview");

  const sidebarItems = [
    { id: "overview", icon: LayoutDashboard, label: "Overview" },
    { id: "officers", icon: Users, label: "Officers" },
    { id: "complaints", icon: FileText, label: "All Complaints" },
    { id: "map", icon: MapPin, label: "Heatmap" },
    { id: "disasters", icon: AlertTriangle, label: "Disasters" },
    { id: "settings", icon: Settings, label: "Settings" },
  ];

  const stats = [
    { label: "Total Complaints", value: "12,847", change: "+12%", icon: FileText, color: "text-primary" },
    { label: "Resolved", value: "11,234", change: "+8%", icon: CheckCircle, color: "text-success" },
    { label: "Critical Pending", value: "89", change: "-5%", icon: AlertTriangle, color: "text-emergency" },
    { label: "Active Officers", value: "156", change: "+3%", icon: Users, color: "text-warning" },
  ];

  const topOfficers = [
    { name: "Suresh Singh", department: "Water Supply", resolved: 234, rating: 4.8 },
    { name: "Rajesh Kumar", department: "Electricity", resolved: 198, rating: 4.6 },
    { name: "Priya Sharma", department: "Health", resolved: 187, rating: 4.9 },
    { name: "Amit Verma", department: "Roads", resolved: 165, rating: 4.5 },
  ];

  const districtData = [
    { name: "Block A", complaints: 450, resolved: 412, pending: 38 },
    { name: "Block B", complaints: 380, resolved: 356, pending: 24 },
    { name: "Block C", complaints: 520, resolved: 478, pending: 42 },
    { name: "Block D", complaints: 290, resolved: 267, pending: 23 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col w-64 border-r border-border bg-card min-h-[calc(100vh-4rem)]">
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Admin Panel</p>
                <p className="text-xs text-muted-foreground">District Level</p>
              </div>
            </div>
          </div>
          <nav className="flex-1 p-4 space-y-1">
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === item.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">
              {language === "hi" ? `नमस्ते, ${user?.nameHi || "प्रशासक"}` : `Hello, ${user?.name || "Admin"}`}
            </h1>
            <p className="text-muted-foreground">District Administration Dashboard</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    <Badge variant="outline" className={stat.change.startsWith('+') ? 'text-success' : 'text-emergency'}>
                      {stat.change}
                    </Badge>
                  </div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Heatmap Preview */}
            <Card className="lg:col-span-2">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-primary" />
                  National Grievance Heatmap
                </CardTitle>
                <Button variant="outline" size="sm" className="gap-1">
                  View Full Map <ChevronRight className="w-4 h-4" />
                </Button>
              </CardHeader>
              <CardContent>
                {/* Simulated Heatmap */}
                <div className="h-64 bg-gradient-to-br from-success/20 via-warning/30 to-emergency/40 rounded-xl relative overflow-hidden">
                  <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 gap-1 p-4">
                    {Array.from({ length: 24 }).map((_, i) => {
                      const intensity = Math.random();
                      const color = intensity > 0.7 ? 'bg-emergency/60' : intensity > 0.4 ? 'bg-warning/50' : 'bg-success/40';
                      return (
                        <div key={i} className={`${color} rounded animate-pulse`} style={{ animationDelay: `${i * 0.1}s` }} />
                      );
                    })}
                  </div>
                  <div className="absolute bottom-4 left-4 bg-card/95 backdrop-blur-sm rounded-lg p-2 text-xs">
                    <div className="flex gap-3">
                      <span className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-success" /> Low</span>
                      <span className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-warning" /> Medium</span>
                      <span className="flex items-center gap-1"><div className="w-3 h-3 rounded bg-emergency" /> High</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Top Officers */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <TrendingUp className="w-5 h-5 text-success" />
                  Top Officers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {topOfficers.map((officer, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-gradient-primary text-white text-xs flex items-center justify-center font-bold">
                      {index + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">{officer.name}</p>
                      <p className="text-xs text-muted-foreground">{officer.department}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{officer.resolved}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-0.5">
                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                        {officer.rating}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* District Data */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-lg">District-wise Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {districtData.map((district) => (
                    <div key={district.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{district.name}</span>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-muted-foreground">{district.complaints} total</span>
                          <span className="text-success">{district.resolved} resolved</span>
                          <span className="text-warning">{district.pending} pending</span>
                        </div>
                      </div>
                      <Progress value={(district.resolved / district.complaints) * 100} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Users className="w-4 h-4" />
                  Manage Officers
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <Clock className="w-4 h-4" />
                  SLA Settings
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Escalation Rules
                </Button>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <FileText className="w-4 h-4" />
                  Generate Report
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;