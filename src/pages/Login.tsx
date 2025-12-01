import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { User, Shield, Briefcase, Phone, Mail, Lock, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { toast } from "@/hooks/use-toast";

type Role = "citizen" | "officer" | "admin";
type Step = "role" | "credentials" | "otp";

const Login = () => {
  const { t } = useLanguage();
  const { login } = useAuth();
  const navigate = useNavigate();
  
  const [step, setStep] = useState<Step>("role");
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const roles = [
    { id: "citizen" as Role, icon: User, label: t("citizen"), labelHi: "नागरिक", desc: "File and track complaints" },
    { id: "officer" as Role, icon: Briefcase, label: t("officer"), labelHi: "अधिकारी", desc: "Handle assigned grievances" },
    { id: "admin" as Role, icon: Shield, label: t("admin"), labelHi: "प्रशासक", desc: "System administration" }
  ];

  const handleRoleSelect = (role: Role) => {
    setSelectedRole(role);
    setStep("credentials");
  };

  const handleSendOTP = async () => {
    if (!phone || phone.length < 10) {
      toast({ title: "Invalid phone number", variant: "destructive" });
      return;
    }
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    setStep("otp");
    toast({ title: "OTP Sent", description: "Check your phone for OTP" });
  };

  const handleVerifyOTP = async () => {
    if (otp.length < 6) {
      toast({ title: "Please enter complete OTP", variant: "destructive" });
      return;
    }
    setIsLoading(true);
    const success = await login(selectedRole!, { phone });
    setIsLoading(false);
    if (success) {
      toast({ title: "Login Successful", description: "Welcome!" });
      navigate(`/${selectedRole}`);
    }
  };

  const handleOfficerAdminLogin = async () => {
    if (!email || !password) {
      toast({ title: "Please fill all fields", variant: "destructive" });
      return;
    }
    setIsLoading(true);
    const success = await login(selectedRole!, { email, password });
    setIsLoading(false);
    if (success) {
      toast({ title: "Login Successful", description: "Welcome!" });
      navigate(`/${selectedRole}`);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto">
          {/* Step: Role Selection */}
          {step === "role" && (
            <Card>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">{t("selectRole")}</CardTitle>
                <CardDescription>Choose how you want to access the system</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {roles.map((role) => (
                  <button
                    key={role.id}
                    onClick={() => handleRoleSelect(role.id)}
                    className="w-full p-4 rounded-xl border border-border hover:border-primary hover:bg-primary/5 transition-all flex items-center gap-4 text-left"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center">
                      <role.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">{role.label}</p>
                      <p className="text-sm text-muted-foreground">{role.desc}</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-muted-foreground" />
                  </button>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Step: Citizen Credentials (Phone) */}
          {step === "credentials" && selectedRole === "citizen" && (
            <Card>
              <CardHeader className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-4">
                  <User className="w-8 h-8 text-white" />
                </div>
                <CardTitle>{t("citizen")} {t("login")}</CardTitle>
                <CardDescription>{t("enterMobile")}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="tel"
                    placeholder="Enter 10-digit mobile number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    className="pl-10"
                  />
                </div>
                <Button 
                  className="w-full bg-gradient-primary" 
                  onClick={handleSendOTP}
                  disabled={isLoading}
                >
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                  {t("sendOTP")}
                </Button>
                <Button variant="ghost" className="w-full" onClick={() => setStep("role")}>
                  Back to Role Selection
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Step: OTP Verification */}
          {step === "otp" && selectedRole === "citizen" && (
            <Card>
              <CardHeader className="text-center">
                <CardTitle>{t("verifyOTP")}</CardTitle>
                <CardDescription>Enter the 6-digit OTP sent to {phone}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex justify-center">
                  <InputOTP maxLength={6} value={otp} onChange={setOtp}>
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                </div>
                <Button 
                  className="w-full bg-gradient-primary" 
                  onClick={handleVerifyOTP}
                  disabled={isLoading}
                >
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                  {t("verifyOTP")}
                </Button>
                <p className="text-center text-sm text-muted-foreground">
                  Didn't receive OTP?{" "}
                  <button className="text-primary hover:underline" onClick={handleSendOTP}>
                    Resend
                  </button>
                </p>
              </CardContent>
            </Card>
          )}

          {/* Step: Officer/Admin Credentials (Email + Password) */}
          {step === "credentials" && (selectedRole === "officer" || selectedRole === "admin") && (
            <Card>
              <CardHeader className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-4">
                  {selectedRole === "officer" ? (
                    <Briefcase className="w-8 h-8 text-white" />
                  ) : (
                    <Shield className="w-8 h-8 text-white" />
                  )}
                </div>
                <CardTitle>{selectedRole === "officer" ? t("officer") : t("admin")} {t("login")}</CardTitle>
                <CardDescription>Enter your credentials</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button 
                  className="w-full bg-gradient-primary" 
                  onClick={handleOfficerAdminLogin}
                  disabled={isLoading}
                >
                  {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                  {t("login")}
                </Button>
                <Button variant="ghost" className="w-full" onClick={() => setStep("role")}>
                  Back to Role Selection
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default Login;