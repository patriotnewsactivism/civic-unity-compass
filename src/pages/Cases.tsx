import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Search } from "lucide-react";

interface Case {
  id: string;
  title: string;
  description: string | null;
  category: string;
  status: string;
  case_number: string | null;
  filing_date: string | null;
  created_at: string;
}

const Cases = () => {
  const [cases, setCases] = useState<Case[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  useEffect(() => {
    fetchCases();
  }, [categoryFilter]);

  const fetchCases = async () => {
    try {
      let query = supabase
        .from("cases")
        .select("*")
        .order("created_at", { ascending: false });

      if (categoryFilter !== "all") {
        query = query.eq("category", categoryFilter as any);
      }

      const { data, error } = await query;

      if (error) throw error;
      setCases(data || []);
    } catch (error: any) {
      toast.error("Failed to load cases");
    } finally {
      setIsLoading(false);
    }
  };

  const filteredCases = cases.filter(
    (c) =>
      searchQuery === "" ||
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500";
      case "closed":
        return "bg-gray-500";
      case "pending":
        return "bg-yellow-500";
      case "appealed":
        return "bg-blue-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Civil Rights Cases</h1>
          <p className="text-muted-foreground">
            Browse and search through documented civil rights cases
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search cases..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full md:w-[200px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="voting_rights">Voting Rights</SelectItem>
              <SelectItem value="police_brutality">Police Brutality</SelectItem>
              <SelectItem value="housing_discrimination">Housing Discrimination</SelectItem>
              <SelectItem value="employment_discrimination">Employment Discrimination</SelectItem>
              <SelectItem value="education">Education</SelectItem>
              <SelectItem value="criminal_justice">Criminal Justice</SelectItem>
              <SelectItem value="immigration">Immigration</SelectItem>
              <SelectItem value="lgbtq_rights">LGBTQ+ Rights</SelectItem>
              <SelectItem value="disability_rights">Disability Rights</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            <p className="col-span-full text-center text-muted-foreground">Loading cases...</p>
          ) : filteredCases.length === 0 ? (
            <p className="col-span-full text-center text-muted-foreground">No cases found</p>
          ) : (
            filteredCases.map((caseItem) => (
              <Card key={caseItem.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-lg">{caseItem.title}</CardTitle>
                    <Badge className={getStatusColor(caseItem.status)}>
                      {caseItem.status}
                    </Badge>
                  </div>
                  <CardDescription>
                    {caseItem.case_number && <span>Case #{caseItem.case_number}</span>}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                    {caseItem.description || "No description available"}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="outline">
                      {caseItem.category.replace(/_/g, " ")}
                    </Badge>
                    {caseItem.filing_date && (
                      <Badge variant="outline">
                        Filed: {new Date(caseItem.filing_date).toLocaleDateString()}
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Cases;