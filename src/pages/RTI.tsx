import { Navbar } from "@/components/layout/Navbar";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { useLanguage } from "@/contexts/LanguageContext";
import { FileText, Clock, CheckCircle, AlertTriangle, Download, Eye, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const RTI = () => {
  const { t, language } = useLanguage();

  const stats = [
    { label: "Total RTIs Filed", value: "2,847", icon: FileText, color: "text-primary" },
    { label: "Pending", value: "234", icon: Clock, color: "text-warning" },
    { label: "Resolved", value: "2,456", icon: CheckCircle, color: "text-success" },
    { label: "Auto-Generated", value: "1,203", icon: TrendingUp, color: "text-secondary-foreground" },
  ];

  const departmentData = [
    { name: "Water Supply", filed: 456, resolved: 412, rate: 90 },
    { name: "Public Works", filed: 389, resolved: 334, rate: 86 },
    { name: "Health", filed: 312, resolved: 298, rate: 96 },
    { name: "Education", filed: 278, resolved: 245, rate: 88 },
    { name: "Agriculture", filed: 198, resolved: 167, rate: 84 },
    { name: "Electricity", filed: 167, resolved: 145, rate: 87 },
  ];

  const recentRTIs = [
    { id: "RTI-2024-001", subject: "Water supply project details", subjectHi: "जल आपूर्ति परियोजना विवरण", status: "resolved", date: "Jan 15, 2024" },
    { id: "RTI-2024-002", subject: "Road construction budget", subjectHi: "सड़क निर्माण बजट", status: "pending", date: "Jan 14, 2024" },
    { id: "RTI-2024-003", subject: "PHC medicine procurement", subjectHi: "PHC दवाई खरीद", status: "resolved", date: "Jan 13, 2024" },
    { id: "RTI-2024-004", subject: "School renovation expenses", subjectHi: "स्कूल नवीनीकरण खर्च", status: "pending", date: "Jan 12, 2024" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <FloatingActions />

      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            {t("rti")} & Transparency
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Public accountability through Right to Information. Track all government responses and auto-generated RTIs.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-4 text-center">
                <stat.icon className={`w-8 h-8 mx-auto mb-2 ${stat.color}`} />
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Department-wise Data */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Department-wise RTI Statistics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {departmentData.map((dept) => (
                    <div key={dept.name} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-foreground">{dept.name}</span>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-muted-foreground">{dept.filed} filed</span>
                          <span className="text-success">{dept.resolved} resolved</span>
                          <Badge variant="outline" className="text-success">
                            {dept.rate}%
                          </Badge>
                        </div>
                      </div>
                      <Progress value={dept.rate} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Public Accountability */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Public Accountability Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-muted/30 rounded-xl">
                    <p className="text-3xl font-bold text-primary">4.2</p>
                    <p className="text-sm text-muted-foreground">Days Avg. Response Time</p>
                  </div>
                  <div className="text-center p-4 bg-muted/30 rounded-xl">
                    <p className="text-3xl font-bold text-success">91%</p>
                    <p className="text-sm text-muted-foreground">On-time Response Rate</p>
                  </div>
                  <div className="text-center p-4 bg-muted/30 rounded-xl">
                    <p className="text-3xl font-bold text-secondary-foreground">₹2.3Cr</p>
                    <p className="text-sm text-muted-foreground">Budget Disclosed</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent RTIs */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  Recent RTIs
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentRTIs.map((rti) => (
                  <div key={rti.id} className="p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono text-muted-foreground">{rti.id}</span>
                      <Badge variant={rti.status === "resolved" ? "default" : "outline"} className={
                        rti.status === "resolved" ? "bg-success" : ""
                      }>
                        {rti.status}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium text-foreground mb-1">
                      {language === "hi" ? rti.subjectHi : rti.subject}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{rti.date}</span>
                      <Button variant="ghost" size="sm" className="h-7 gap-1">
                        <Eye className="w-3 h-3" />
                        View
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Auto RTI Info */}
            <Card className="mt-6 border-primary/30 bg-primary/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-primary" />
                  Auto-RTI Feature
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  When your complaint exceeds SLA, an RTI request is automatically generated for transparency.
                </p>
                <Button variant="outline" className="w-full gap-2">
                  <Download className="w-4 h-4" />
                  Download RTI Template
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default RTI;