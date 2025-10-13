import { Link, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Scale, Map, FileText, Newspaper, Briefcase, User, LogOut, ScrollText, BarChart3, AlertTriangle, Users, Brain } from "lucide-react";
import { useEffect, useState } from "react";
import { User as SupabaseUser } from "@supabase/supabase-js";

const Navigation = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<SupabaseUser | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    toast.success("Signed out successfully");
    navigate("/auth");
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <Scale className="h-6 w-6 text-primary" />
          <span className="font-bold text-xl">Civil Rights Tool</span>
        </Link>
        
        <div className="flex items-center gap-6">
          <Link to="/map" className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
            <Map className="h-4 w-4" />
            <span className="hidden md:inline">Map</span>
          </Link>
          <Link to="/cases" className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
            <Briefcase className="h-4 w-4" />
            <span className="hidden md:inline">Cases</span>
          </Link>
          <Link to="/news" className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
            <Newspaper className="h-4 w-4" />
            <span className="hidden md:inline">News</span>
          </Link>
          <Link to="/documents" className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
            <FileText className="h-4 w-4" />
            <span className="hidden md:inline">Documents</span>
          </Link>
          <Link to="/toolkits" className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
            <Briefcase className="h-4 w-4" />
            <span className="hidden md:inline">Toolkits</span>
          </Link>
          <Link to="/foia" className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
            <ScrollText className="h-4 w-4" />
            <span className="hidden md:inline">FOIA</span>
          </Link>
          <Link to="/analytics" className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
            <BarChart3 className="h-4 w-4" />
            <span className="hidden md:inline">Analytics</span>
          </Link>
          <Link to="/incident-report" className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
            <AlertTriangle className="h-4 w-4" />
            <span className="hidden md:inline">Report</span>
          </Link>
          <Link to="/organize" className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
            <Users className="h-4 w-4" />
            <span className="hidden md:inline">Organize</span>
          </Link>
          <Link to="/legal-assistant" className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
            <Brain className="h-4 w-4" />
            <span className="hidden md:inline">Legal AI</span>
          </Link>

          {user ? (
            <div className="flex items-center gap-2">
              <Link to="/profile">
                <Button variant="ghost" size="icon">
                  <User className="h-4 w-4" />
                </Button>
              </Link>
              <Button variant="ghost" size="icon" onClick={handleSignOut}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <Link to="/auth">
              <Button variant="default" size="sm">Sign In</Button>
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;