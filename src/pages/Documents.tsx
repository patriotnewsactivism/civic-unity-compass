import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { FileText, Download } from "lucide-react";

interface DocumentTemplate {
  id: string;
  name: string;
  description: string | null;
  category: string;
  instructions: string | null;
}

const Documents = () => {
  const [templates, setTemplates] = useState<DocumentTemplate[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchTemplates();
  }, []);

  const fetchTemplates = async () => {
    try {
      const { data, error } = await supabase
        .from("document_templates")
        .select("*")
        .order("name");

      if (error) throw error;
      setTemplates(data || []);
    } catch (error: any) {
      toast.error("Failed to load document templates");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Legal Document Templates</h1>
          <p className="text-muted-foreground">
            Generate customized legal documents for civil rights cases
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            <p className="col-span-full text-center text-muted-foreground">Loading templates...</p>
          ) : templates.length === 0 ? (
            <Card className="col-span-full">
              <CardContent className="flex flex-col items-center justify-center py-12">
                <FileText className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-lg font-semibold mb-2">No Templates Available</p>
                <p className="text-sm text-muted-foreground text-center max-w-md">
                  Document templates will be added soon. These will help you generate legal documents
                  for various civil rights cases.
                </p>
              </CardContent>
            </Card>
          ) : (
            templates.map((template) => (
              <Card key={template.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-lg">{template.name}</CardTitle>
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <CardDescription>
                    <Badge variant="outline">
                      {template.category.replace(/_/g, " ")}
                    </Badge>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                    {template.description || "No description available"}
                  </p>
                  {template.instructions && (
                    <p className="text-xs text-muted-foreground mb-4 line-clamp-2">
                      Instructions: {template.instructions}
                    </p>
                  )}
                  <Button className="w-full" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Use Template
                  </Button>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Documents;