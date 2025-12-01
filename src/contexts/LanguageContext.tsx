import { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "hi";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<string, Record<Language, string>> = {
  // Navigation
  home: { en: "Home", hi: "होम" },
  login: { en: "Login", hi: "लॉगिन" },
  logout: { en: "Logout", hi: "लॉगआउट" },
  dashboard: { en: "Dashboard", hi: "डैशबोर्ड" },
  liveMap: { en: "Live Map", hi: "लाइव मैप" },
  rti: { en: "RTI", hi: "आरटीआई" },
  disasterAlerts: { en: "Disaster Alerts", hi: "आपदा अलर्ट" },
  
  // Hero Section
  taglineEn: { en: "Your Voice, Your Right", hi: "Your Voice, Your Right" },
  taglineHi: { en: "आपकी आवाज़, आपका अधिकार", hi: "आपकी आवाज़, आपका अधिकार" },
  heroSubtitle: { 
    en: "AI-powered voice-based grievance redressal for rural India", 
    hi: "ग्रामीण भारत के लिए AI-संचालित आवाज-आधारित शिकायत निवारण" 
  },
  
  // Buttons
  registerComplaint: { en: "Register Complaint", hi: "शिकायत दर्ज करें" },
  trackComplaint: { en: "Track Complaint", hi: "शिकायत ट्रैक करें" },
  viewLiveIssues: { en: "View Live Issues", hi: "लाइव समस्याएं देखें" },
  speakNow: { en: "Speak Now", hi: "अभी बोलें" },
  tapToSpeak: { en: "Tap to Speak", hi: "बोलने के लिए टैप करें" },
  submit: { en: "Submit", hi: "जमा करें" },
  cancel: { en: "Cancel", hi: "रद्द करें" },
  
  // Counters
  complaintsToday: { en: "Complaints Today", hi: "आज की शिकायतें" },
  resolvedToday: { en: "Resolved Today", hi: "आज हल हुईं" },
  emergencies: { en: "Emergencies", hi: "आपातकाल" },
  activeOfficers: { en: "Active Officers", hi: "सक्रिय अधिकारी" },
  
  // Status
  pending: { en: "Pending", hi: "लंबित" },
  assigned: { en: "Assigned", hi: "सौंपी गई" },
  inProgress: { en: "In Progress", hi: "प्रगति में" },
  resolved: { en: "Resolved", hi: "हल हो गई" },
  
  // Categories
  water: { en: "Water", hi: "पानी" },
  electricity: { en: "Electricity", hi: "बिजली" },
  roads: { en: "Roads", hi: "सड़कें" },
  health: { en: "Health", hi: "स्वास्थ्य" },
  sanitation: { en: "Sanitation", hi: "स्वच्छता" },
  education: { en: "Education", hi: "शिक्षा" },
  agriculture: { en: "Agriculture", hi: "कृषि" },
  other: { en: "Other", hi: "अन्य" },
  
  // Trust indicators
  avgResolutionTime: { en: "Avg. Resolution Time", hi: "औसत समाधान समय" },
  citizenSatisfaction: { en: "Citizen Satisfaction", hi: "नागरिक संतुष्टि" },
  
  // Alerts
  earlyWarning: { en: "Early Warning System", hi: "प्रारंभिक चेतावनी प्रणाली" },
  
  // Dashboard
  myComplaints: { en: "My Complaints", hi: "मेरी शिकायतें" },
  newComplaint: { en: "New Complaint", hi: "नई शिकायत" },
  communityVoting: { en: "Community Voting", hi: "सामुदायिक मतदान" },
  
  // Login
  selectRole: { en: "Select Your Role", hi: "अपनी भूमिका चुनें" },
  citizen: { en: "Citizen", hi: "नागरिक" },
  officer: { en: "Officer", hi: "अधिकारी" },
  admin: { en: "Admin", hi: "प्रशासक" },
  enterMobile: { en: "Enter Mobile Number", hi: "मोबाइल नंबर दर्ज करें" },
  enterOTP: { en: "Enter OTP", hi: "OTP दर्ज करें" },
  sendOTP: { en: "Send OTP", hi: "OTP भेजें" },
  verifyOTP: { en: "Verify OTP", hi: "OTP सत्यापित करें" },
  
  // Misc
  recentlyResolved: { en: "Recently Resolved", hi: "हाल ही में हल हुईं" },
  howItWorks: { en: "How It Works", hi: "यह कैसे काम करता है" },
  tollFree: { en: "Toll Free", hi: "टोल फ्री" },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}