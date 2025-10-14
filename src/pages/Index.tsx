import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import {
  Scale, Map, FileText, Newspaper, Briefcase, Users, Shield,
  BarChart3, AlertTriangle, ScrollText, User, Target, Zap, Brain
} from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container mx-auto text-center">
          <Scale className="h-16 w-16 mx-auto mb-6 text-primary" />
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            Civil Rights Tool
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Comprehensive AI-powered platform for civil rights advocacy, featuring real-time incident reporting,
            advanced analytics, community organizing tools, and professional legal resources.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/incident-report">
              <Button size="lg" className="gap-2">
                <AlertTriangle className="h-5 w-5" />
                Report Incident
              </Button>
            </Link>
            <Link to="/organize">
              <Button size="lg" variant="outline" className="gap-2">
                <Users className="h-5 w-5" />
                Organize Campaign
              </Button>
            </Link>
            <Link to="/analytics">
              <Button size="lg" variant="outline" className="gap-2">
                <BarChart3 className="h-5 w-5" />
                View Analytics
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Advanced Civil Rights Platform
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Map className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Interactive Map</CardTitle>
                <CardDescription>
                  Explore civil rights information across all 50 US states
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  View state-specific laws, organizations, and resources on an interactive map.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Briefcase className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Case Explorer</CardTitle>
                <CardDescription>
                  Browse documented civil rights cases
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Search and filter through a comprehensive database of civil rights cases.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Newspaper className="h-10 w-10 text-primary mb-2" />
                <CardTitle>News Tracking</CardTitle>
                <CardDescription>
                  Stay updated with civil rights developments
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Access the latest news and updates on civil rights issues nationwide.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <FileText className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Legal Documents</CardTitle>
                <CardDescription>
                  Generate legal documentation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Create customized legal documents using our template system.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Activist Toolkit</CardTitle>
                <CardDescription>
                  Tools for community organizers
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Access resources and guides for effective civil rights activism.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Shield className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Journalist Resources</CardTitle>
                <CardDescription>
                  Support for investigative reporting
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Tools and resources for journalists covering civil rights stories.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <BarChart3 className="h-10 w-10 text-primary mb-2" />
                <CardTitle>AI-Powered Analytics</CardTitle>
                <CardDescription>
                  Advanced data insights and bias detection
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Machine learning analysis of civil rights data with predictive insights.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <AlertTriangle className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Real-Time Reporting</CardTitle>
                <CardDescription>
                  Instant incident documentation
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  GPS-enabled incident reporting with evidence collection and witness coordination.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Community Organizing</CardTitle>
                <CardDescription>
                  Campaign and volunteer management
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Complete platform for organizing campaigns, managing volunteers, and tracking progress.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <ScrollText className="h-10 w-10 text-primary mb-2" />
                <CardTitle>FOIA Assistant</CardTitle>
                <CardDescription>
                  Automated government records requests
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  AI-powered FOIA request generation with attorney network integration.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <User className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Professional Profiles</CardTitle>
                <CardDescription>
                  Advocacy and legal networking
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Connect with civil rights attorneys, activists, and advocacy organizations.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-2 border-primary/20">
              <CardHeader>
                <Zap className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Real-Time Features</CardTitle>
                <CardDescription>
                  Live updates and notifications
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Breaking news alerts, live incident tracking, and instant legal support coordination.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-2 border-accent/20">
              <CardHeader>
                <Brain className="h-10 w-10 text-accent mb-2" />
                <CardTitle>AI Legal Assistant</CardTitle>
                <CardDescription>
                  GPT-powered legal research and analysis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Advanced AI research, case outcome prediction, and document analysis for civil rights law.
                </p>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <Target className="h-10 w-10 text-primary mb-2" />
                <CardTitle>PWA Mobile Ready</CardTitle>
                <CardDescription>
                  Install as native mobile app
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Offline capability, push notifications, and native mobile experience.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Advanced Features Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-accent/10 via-background to-primary/10">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Next-Generation Civil Rights Technology
          </h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-4xl mx-auto">
            Our platform leverages cutting-edge AI and machine learning to provide unprecedented
            insights into civil rights violations, predictive analytics for high-risk areas,
            and automated bias detection across institutional data.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="p-6">
              <Target className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-3">AI Bias Detection</h3>
              <p className="text-muted-foreground">
                Machine learning algorithms analyze judicial decisions, police reports, and hiring practices
                to identify and quantify systemic bias patterns.
              </p>
            </div>

            <div className="p-6">
              <Zap className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-3">Real-Time Intelligence</h3>
              <p className="text-muted-foreground">
                Live incident monitoring, GPS-enabled reporting, and instant legal support coordination
                for rapid response to civil rights violations.
              </p>
            </div>

            <div className="p-6">
              <BarChart3 className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="text-xl font-semibold mb-3">Predictive Analytics</h3>
              <p className="text-muted-foreground">
                Advanced forecasting models identify high-risk areas and predict case outcomes
                to optimize advocacy strategy and resource allocation.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/analytics">
              <Button size="lg" className="gap-2">
                <BarChart3 className="h-5 w-5" />
                Explore AI Analytics
              </Button>
            </Link>
            <Link to="/incident-report">
              <Button size="lg" variant="outline" className="gap-2">
                <AlertTriangle className="h-5 w-5" />
                Try Real-Time Reporting
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join the Fight for Justice
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Create an account to contribute cases, save resources, and stay connected
            with the civil rights community.
          </p>
          <Link to="/auth">
            <Button size="lg">Get Started</Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;
