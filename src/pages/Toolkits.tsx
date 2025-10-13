import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Briefcase, Users } from "lucide-react";

interface Toolkit {
  id: string;
  title: string;
  description: string | null;
  type: string;
}

const Toolkits = () => {
  const [toolkits, setToolkits] = useState<Toolkit[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchToolkits();
  }, []);

  const fetchToolkits = async () => {
    try {
      const { data, error } = await supabase
        .from("toolkits")
        .select("*")
        .order("title");

      if (error) throw error;
      setToolkits(data || []);
    } catch (error: any) {
      toast.error("Failed to load toolkits");
    } finally {
      setIsLoading(false);
    }
  };

  const activistToolkits = toolkits.filter((t) => t.type === "activist");
  const journalistToolkits = toolkits.filter((t) => t.type === "journalist");

  const renderToolkits = (kits: Toolkit[]) => {
    if (kits.length === 0) {
      return (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Briefcase className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-lg font-semibold mb-2">No Toolkits Available</p>
            <p className="text-sm text-muted-foreground text-center max-w-md">
              Toolkits will be added soon to help you with your work.
            </p>
          </CardContent>
        </Card>
      );
    }

    return (
      <div className="grid md:grid-cols-2 gap-6">
        {kits.map((toolkit) => (
          <Card key={toolkit.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="text-lg">{toolkit.title}</CardTitle>
                {toolkit.type === "activist" ? (
                  <Users className="h-5 w-5 text-primary" />
                ) : (
                  <Briefcase className="h-5 w-5 text-primary" />
                )}
              </div>
              <CardDescription>
                <Badge variant="outline">{toolkit.type}</Badge>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {toolkit.description || "No description available"}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Toolkits & Resources</h1>
          <p className="text-muted-foreground">
            Essential tools and resources for activists and journalists
          </p>
        </div>

        <Tabs defaultValue="activist" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="activist">Activist Toolkit</TabsTrigger>
            <TabsTrigger value="journalist">Journalist Toolkit</TabsTrigger>
          </TabsList>
          <TabsContent value="activist" className="mt-6">
            {isLoading ? (
              <p className="text-center text-muted-foreground">Loading toolkits...</p>
            ) : (
              renderToolkits(activistToolkits)
            )}
          </TabsContent>
          <TabsContent value="journalist" className="mt-6">
            {isLoading ? (
              <p className="text-center text-muted-foreground">Loading toolkits...</p>
            ) : (
              renderToolkits(journalistToolkits)
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Toolkits;