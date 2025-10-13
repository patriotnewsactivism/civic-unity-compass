import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface State {
  id: string;
  name: string;
  abbreviation: string;
  description: string | null;
}

const Map = () => {
  const [states, setStates] = useState<State[]>([]);
  const [selectedState, setSelectedState] = useState<State | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchStates();
  }, []);

  const fetchStates = async () => {
    try {
      const { data, error } = await supabase
        .from("states")
        .select("*")
        .order("name");

      if (error) throw error;
      setStates(data || []);
    } catch (error: any) {
      toast.error("Failed to load states");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Interactive US Map</h1>
          <p className="text-muted-foreground">
            Explore civil rights information across all 50 states
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>United States Map</CardTitle>
                <CardDescription>
                  Click on a state to view detailed civil rights information
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="aspect-video bg-gradient-to-br from-primary/5 to-accent/5 rounded-lg flex items-center justify-center">
                  <p className="text-muted-foreground">Interactive map will be rendered here</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle>State Information</CardTitle>
                <CardDescription>
                  {selectedState ? selectedState.name : "Select a state to view details"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {selectedState ? (
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold mb-2">Description</h3>
                      <p className="text-sm text-muted-foreground">
                        {selectedState.description || "No description available"}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Select a state from the map to view civil rights laws, organizations, and resources.
                  </p>
                )}
              </CardContent>
            </Card>

            <Card className="mt-4">
              <CardHeader>
                <CardTitle>All States</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {isLoading ? (
                    <p className="text-sm text-muted-foreground">Loading states...</p>
                  ) : states.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No states available</p>
                  ) : (
                    states.map((state) => (
                      <button
                        key={state.id}
                        onClick={() => setSelectedState(state)}
                        className="w-full text-left px-3 py-2 rounded-md hover:bg-accent transition-colors text-sm"
                      >
                        {state.name} ({state.abbreviation})
                      </button>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Map;