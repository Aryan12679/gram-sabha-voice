import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { LanguageToggle } from "./LanguageToggle";
import { Menu, X, Home, MapPin, FileText, AlertTriangle, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navbar() {
  const { t } = useLanguage();
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { to: "/", label: t("home"), icon: Home },
    { to: "/map", label: t("liveMap"), icon: MapPin },
    { to: "/rti", label: t("rti"), icon: FileText },
    { to: "/disaster", label: t("disasterAlerts"), icon: AlertTriangle },
  ];

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const getDashboardLink = () => {
    if (!user) return "/login";
    switch (user.role) {
      case "citizen": return "/citizen";
      case "officer": return "/officer";
      case "admin": return "/admin";
      default: return "/";
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
              <span className="text-white font-bold text-lg">ग्र</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-bold text-foreground leading-tight">Smart Village</p>
              <p className="text-xs text-muted-foreground">Grievance System</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                <link.icon className="w-4 h-4" />
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            <LanguageToggle />
            
            {isAuthenticated ? (
              <div className="hidden md:flex items-center gap-3">
                <Link to={getDashboardLink()}>
                  <Button variant="outline" size="sm" className="gap-2">
                    <User className="w-4 h-4" />
                    {t("dashboard")}
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-2">
                  <LogOut className="w-4 h-4" />
                  {t("logout")}
                </Button>
              </div>
            ) : (
              <Link to="/login" className="hidden md:block">
                <Button size="sm" className="bg-gradient-primary hover:opacity-90">
                  {t("login")}
                </Button>
              </Link>
            )}

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <div className="flex flex-col gap-6 mt-8">
                  {navLinks.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 text-lg font-medium text-foreground hover:text-primary transition-colors"
                    >
                      <link.icon className="w-5 h-5" />
                      {link.label}
                    </Link>
                  ))}
                  
                  <div className="border-t pt-6">
                    {isAuthenticated ? (
                      <>
                        <Link
                          to={getDashboardLink()}
                          onClick={() => setIsOpen(false)}
                          className="flex items-center gap-3 text-lg font-medium text-foreground mb-4"
                        >
                          <User className="w-5 h-5" />
                          {t("dashboard")}
                        </Link>
                        <Button variant="outline" onClick={handleLogout} className="w-full gap-2">
                          <LogOut className="w-4 h-4" />
                          {t("logout")}
                        </Button>
                      </>
                    ) : (
                      <Link to="/login" onClick={() => setIsOpen(false)}>
                        <Button className="w-full bg-gradient-primary">
                          {t("login")}
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}