import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { User, Settings, Activity, Bell, Shield, FileText, MapPin, Users, Calendar, Briefcase } from "lucide-react";
import { User as SupabaseUser } from "@supabase/supabase-js";

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [profile, setProfile] = useState({
    fullName: "",
    username: "",
    bio: "",
    location: "",
    organization: "",
    specialties: [] as string[],
    phoneNumber: "",
    website: ""
  });

  const [userActivity, setUserActivity] = useState({
    casesViewed: 127,
    documentsGenerated: 23,
    reportsSubmitted: 8,
    foiaRequestsSent: 12,
    joinDate: "2024-01-15"
  });

  useEffect(() => {
    const getUser = async () => {
      const { data: { session }, error } = await supabase.auth.getSession();

      if (!session) {
        navigate("/auth");
        return;
      }

      setUser(session.user);

      // Load profile data from user metadata
      if (session.user.user_metadata) {
        setProfile({
          fullName: session.user.user_metadata.full_name || "",
          username: session.user.user_metadata.username || "",
          bio: session.user.user_metadata.bio || "",
          location: session.user.user_metadata.location || "",
          organization: session.user.user_metadata.organization || "",
          specialties: session.user.user_metadata.specialties || [],
          phoneNumber: session.user.user_metadata.phone_number || "",
          website: session.user.user_metadata.website || ""
        });
      }
    };

    getUser();
  }, [navigate]);

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { error } = await supabase.auth.updateUser({
        data: {
          full_name: profile.fullName,
          username: profile.username,
          bio: profile.bio,
          location: profile.location,
          organization: profile.organization,
          specialties: profile.specialties,
          phone_number: profile.phoneNumber,
          website: profile.website
        }
      });

      if (error) throw error;

      toast.success("Profile updated successfully!");
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("Error updating profile");
    } finally {
      setIsLoading(false);
    }
  };

  const addSpecialty = (specialty: string) => {
    if (specialty && !profile.specialties.includes(specialty)) {
      setProfile(prev => ({
        ...prev,
        specialties: [...prev.specialties, specialty]
      }));
    }
  };

  const removeSpecialty = (specialty: string) => {
    setProfile(prev => ({
      ...prev,
      specialties: prev.specialties.filter(s => s !== specialty)
    }));
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">User Profile</h1>
          <p className="text-muted-foreground">Manage your account and civil rights advocacy profile</p>
        </div>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="activity" className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Activity
            </TabsTrigger>
            <TabsTrigger value="preferences" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Preferences
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Security
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Profile Information
                </CardTitle>
                <CardDescription>
                  Update your personal information and civil rights advocacy details
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleProfileUpdate} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="fullName">Full Name</Label>
                      <Input
                        id="fullName"
                        value={profile.fullName}
                        onChange={(e) => setProfile(prev => ({ ...prev, fullName: e.target.value }))}
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="username">Username</Label>
                      <Input
                        id="username"
                        value={profile.username}
                        onChange={(e) => setProfile(prev => ({ ...prev, username: e.target.value }))}
                        placeholder="Choose a username"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      value={profile.bio}
                      onChange={(e) => setProfile(prev => ({ ...prev, bio: e.target.value }))}
                      placeholder="Tell us about your civil rights advocacy work..."
                      rows={3}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={profile.location}
                        onChange={(e) => setProfile(prev => ({ ...prev, location: e.target.value }))}
                        placeholder="City, State"
                      />
                    </div>
                    <div>
                      <Label htmlFor="organization">Organization</Label>
                      <Input
                        id="organization"
                        value={profile.organization}
                        onChange={(e) => setProfile(prev => ({ ...prev, organization: e.target.value }))}
                        placeholder="Your organization or law firm"
                      />
                    </div>
                  </div>

                  <div>
                    <Label>Specialties</Label>
                    <div className="flex flex-wrap gap-2 mt-2 mb-2">
                      {profile.specialties.map((specialty) => (
                        <Badge key={specialty} variant="secondary" className="cursor-pointer"
                               onClick={() => removeSpecialty(specialty)}>
                          {specialty} ×
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {["Civil Rights Law", "Police Misconduct", "Voting Rights", "Housing Discrimination",
                        "Employment Law", "First Amendment", "Criminal Justice Reform", "Immigration Rights"].map((specialty) => (
                        <Button
                          key={specialty}
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => addSpecialty(specialty)}
                          disabled={profile.specialties.includes(specialty)}
                        >
                          {specialty}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phoneNumber">Phone Number</Label>
                      <Input
                        id="phoneNumber"
                        value={profile.phoneNumber}
                        onChange={(e) => setProfile(prev => ({ ...prev, phoneNumber: e.target.value }))}
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div>
                      <Label htmlFor="website">Website</Label>
                      <Input
                        id="website"
                        value={profile.website}
                        onChange={(e) => setProfile(prev => ({ ...prev, website: e.target.value }))}
                        placeholder="https://your-website.com"
                      />
                    </div>
                  </div>

                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? "Updating..." : "Update Profile"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Your Civil Rights Activity
                </CardTitle>
                <CardDescription>
                  Track your contributions to civil rights advocacy
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 border rounded-lg">
                    <Briefcase className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <div className="text-2xl font-bold">{userActivity.casesViewed}</div>
                    <div className="text-sm text-muted-foreground">Cases Viewed</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <FileText className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <div className="text-2xl font-bold">{userActivity.documentsGenerated}</div>
                    <div className="text-sm text-muted-foreground">Documents Generated</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <MapPin className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <div className="text-2xl font-bold">{userActivity.reportsSubmitted}</div>
                    <div className="text-sm text-muted-foreground">Violation Reports</div>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <Calendar className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <div className="text-2xl font-bold">{userActivity.foiaRequestsSent}</div>
                    <div className="text-sm text-muted-foreground">FOIA Requests</div>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-muted rounded-lg">
                  <h4 className="font-semibold mb-2">Recent Activity</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Generated Civil Rights Complaint Letter - 2 days ago</li>
                    <li>• Viewed Floyd v. City of New York case details - 3 days ago</li>
                    <li>• Submitted FOIA request to Chicago PD - 1 week ago</li>
                    <li>• Downloaded Activist Toolkit PDF - 1 week ago</li>
                    <li>• Reported violation in Los Angeles County - 2 weeks ago</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="preferences" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5" />
                  Notification Preferences
                </CardTitle>
                <CardDescription>
                  Configure how you receive civil rights updates and alerts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Breaking Civil Rights News</h4>
                      <p className="text-sm text-muted-foreground">Get notified about major developments</p>
                    </div>
                    <Button variant="outline" size="sm">Configure</Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Case Updates</h4>
                      <p className="text-sm text-muted-foreground">Follow important case developments</p>
                    </div>
                    <Button variant="outline" size="sm">Configure</Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">Local Incidents</h4>
                      <p className="text-sm text-muted-foreground">Civil rights violations in your area</p>
                    </div>
                    <Button variant="outline" size="sm">Configure</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Security Settings
                </CardTitle>
                <CardDescription>
                  Protect your civil rights advocacy account
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label>Email Address</Label>
                    <Input value={user.email || ""} disabled className="mt-1" />
                    <p className="text-xs text-muted-foreground mt-1">
                      Contact support to change your email address
                    </p>
                  </div>

                  <div className="pt-4 border-t">
                    <Button variant="outline" className="mr-2">Change Password</Button>
                    <Button variant="outline">Enable Two-Factor Authentication</Button>
                  </div>

                  <div className="pt-4 border-t">
                    <h4 className="font-medium mb-2">Account Security</h4>
                    <p className="text-sm text-muted-foreground mb-4">
                      Your civil rights advocacy work requires strong security. We recommend enabling
                      two-factor authentication and using a strong, unique password.
                    </p>
                    <Button variant="secondary">Download Account Data</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Profile;