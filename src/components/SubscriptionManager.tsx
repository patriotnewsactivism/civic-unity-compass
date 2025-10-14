import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { toast } from 'sonner';
import {
  Crown, Check, X, Zap, Shield, Users, BarChart3, FileText,
  Brain, MessageSquare, Cloud, Lock, Star, CreditCard,
  Calendar, TrendingUp, AlertTriangle, Smartphone, Globe
} from 'lucide-react';

interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  price: {
    monthly: number;
    yearly: number;
  };
  features: PlanFeature[];
  limitations: PlanLimitation[];
  popular?: boolean;
  tier: 'free' | 'professional' | 'enterprise' | 'ultimate';
}

interface PlanFeature {
  name: string;
  description: string;
  icon: any;
  included: boolean;
  premium?: boolean;
}

interface PlanLimitation {
  resource: string;
  limit: number | 'unlimited';
  unit: string;
}

interface UsageStats {
  cases: { used: number; limit: number };
  reports: { used: number; limit: number };
  teamMembers: { used: number; limit: number };
  storage: { used: number; limit: number }; // in GB
  apiCalls: { used: number; limit: number };
}

interface CurrentSubscription {
  planId: string;
  status: 'active' | 'cancelled' | 'past_due' | 'trial';
  trialEndsAt?: string;
  renewsAt: string;
  cancelledAt?: string;
}

const SubscriptionManager = () => {
  const [currentSubscription, setCurrentSubscription] = useState<CurrentSubscription>({
    planId: 'free',
    status: 'active',
    renewsAt: '2024-11-13T00:00:00Z'
  });
  const [usageStats, setUsageStats] = useState<UsageStats>({
    cases: { used: 8, limit: 10 },
    reports: { used: 3, limit: 5 },
    teamMembers: { used: 2, limit: 3 },
    storage: { used: 1.2, limit: 5 },
    apiCalls: { used: 450, limit: 1000 }
  });
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string>('');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const subscriptionPlans: SubscriptionPlan[] = [
    {
      id: 'free',
      name: 'Community',
      description: 'Perfect for individuals and small advocacy groups',
      price: { monthly: 0, yearly: 0 },
      tier: 'free',
      features: [
        { name: 'Basic Event Monitoring', description: 'Real-time police event tracking', icon: Zap, included: true },
        { name: 'Interactive Map', description: 'Visual event mapping', icon: Globe, included: true },
        { name: 'Basic Reporting', description: 'Simple incident reports', icon: FileText, included: true },
        { name: 'Community Support', description: 'Forum-based support', icon: Users, included: true },
        { name: 'AI Analytics', description: 'Advanced predictive insights', icon: Brain, included: false, premium: true },
        { name: 'Team Collaboration', description: 'Multi-user workspace', icon: MessageSquare, included: false, premium: true },
        { name: 'Professional Reports', description: 'PDF/Word export with branding', icon: FileText, included: false, premium: true }
      ],
      limitations: [
        { resource: 'Cases', limit: 10, unit: 'active cases' },
        { resource: 'Reports', limit: 5, unit: 'per month' },
        { resource: 'Team Members', limit: 3, unit: 'users' },
        { resource: 'Storage', limit: 5, unit: 'GB' },
        { resource: 'API Calls', limit: 1000, unit: 'per month' }
      ]
    },
    {
      id: 'professional',
      name: 'Professional',
      description: 'Advanced features for legal professionals and organizations',
      price: { monthly: 49, yearly: 490 },
      tier: 'professional',
      popular: true,
      features: [
        { name: 'Basic Event Monitoring', description: 'Real-time police event tracking', icon: Zap, included: true },
        { name: 'Interactive Map', description: 'Visual event mapping', icon: Globe, included: true },
        { name: 'AI Analytics', description: 'Advanced predictive insights', icon: Brain, included: true },
        { name: 'Professional Reports', description: 'PDF/Word export with branding', icon: FileText, included: true },
        { name: 'Case Management', description: 'Full case lifecycle tracking', icon: Shield, included: true },
        { name: 'Priority Support', description: '24/7 email support', icon: Users, included: true },
        { name: 'Team Collaboration', description: 'Multi-user workspace', icon: MessageSquare, included: false, premium: true },
        { name: 'White-label Solution', description: 'Custom branding options', icon: Crown, included: false, premium: true }
      ],
      limitations: [
        { resource: 'Cases', limit: 100, unit: 'active cases' },
        { resource: 'Reports', limit: 50, unit: 'per month' },
        { resource: 'Team Members', limit: 10, unit: 'users' },
        { resource: 'Storage', limit: 50, unit: 'GB' },
        { resource: 'API Calls', limit: 10000, unit: 'per month' }
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'Complete solution for large organizations and government',
      price: { monthly: 149, yearly: 1490 },
      tier: 'enterprise',
      features: [
        { name: 'All Professional Features', description: 'Everything in Professional plan', icon: Check, included: true },
        { name: 'Team Collaboration', description: 'Advanced multi-user workspace', icon: MessageSquare, included: true },
        { name: 'Advanced Security', description: 'SSO, audit logs, encryption', icon: Lock, included: true },
        { name: 'Custom Integrations', description: 'API access and webhooks', icon: Cloud, included: true },
        { name: 'Dedicated Support', description: 'Phone + dedicated success manager', icon: Users, included: true },
        { name: 'Training & Onboarding', description: 'Team training sessions', icon: BarChart3, included: true },
        { name: 'White-label Solution', description: 'Full custom branding', icon: Crown, included: false, premium: true },
        { name: 'On-premise Deployment', description: 'Self-hosted option', icon: Shield, included: false, premium: true }
      ],
      limitations: [
        { resource: 'Cases', limit: 'unlimited', unit: 'active cases' },
        { resource: 'Reports', limit: 'unlimited', unit: 'per month' },
        { resource: 'Team Members', limit: 50, unit: 'users' },
        { resource: 'Storage', limit: 500, unit: 'GB' },
        { resource: 'API Calls', limit: 100000, unit: 'per month' }
      ]
    },
    {
      id: 'ultimate',
      name: 'Ultimate',
      description: 'Enterprise-grade solution with unlimited access',
      price: { monthly: 299, yearly: 2990 },
      tier: 'ultimate',
      features: [
        { name: 'All Enterprise Features', description: 'Everything in Enterprise plan', icon: Check, included: true },
        { name: 'White-label Solution', description: 'Complete custom branding', icon: Crown, included: true },
        { name: 'On-premise Deployment', description: 'Self-hosted with support', icon: Shield, included: true },
        { name: 'Custom Development', description: 'Bespoke feature development', icon: Brain, included: true },
        { name: 'Data Export/Import', description: 'Full data portability', icon: Cloud, included: true },
        { name: '99.9% SLA', description: 'Guaranteed uptime', icon: Star, included: true },
        { name: 'Premium Integrations', description: 'Salesforce, SAP, custom APIs', icon: Zap, included: true }
      ],
      limitations: [
        { resource: 'Cases', limit: 'unlimited', unit: 'active cases' },
        { resource: 'Reports', limit: 'unlimited', unit: 'per month' },
        { resource: 'Team Members', limit: 'unlimited', unit: 'users' },
        { resource: 'Storage', limit: 'unlimited', unit: 'GB' },
        { resource: 'API Calls', limit: 'unlimited', unit: 'per month' }
      ]
    }
  ];

  const currentPlan = subscriptionPlans.find(p => p.id === currentSubscription.planId);

  const getUsagePercentage = (used: number, limit: number | 'unlimited') => {
    if (limit === 'unlimited') return 0;
    return Math.min((used / limit) * 100, 100);
  };

  const getUsageColor = (percentage: number) => {
    if (percentage >= 90) return 'text-red-600';
    if (percentage >= 75) return 'text-yellow-600';
    return 'text-green-600';
  };

  const formatPrice = (price: number, cycle: 'monthly' | 'yearly') => {
    if (price === 0) return 'Free';
    const displayPrice = cycle === 'yearly' ? price / 12 : price;
    const suffix = cycle === 'yearly' ? '/month (billed yearly)' : '/month';
    return `$${Math.round(displayPrice)}${suffix}`;
  };

  const upgradeToPlan = (planId: string) => {
    setSelectedPlan(planId);
    setIsUpgradeModalOpen(true);
  };

  const confirmUpgrade = () => {
    const newPlan = subscriptionPlans.find(p => p.id === selectedPlan);
    if (!newPlan) return;

    setCurrentSubscription({
      planId: selectedPlan,
      status: 'active',
      renewsAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
    });

    // Update usage limits based on new plan
    const newLimits = newPlan.limitations.reduce((acc, limit) => {
      const resource = limit.resource.toLowerCase().replace(' ', '');
      if (resource in usageStats) {
        acc[resource as keyof UsageStats] = {
          used: usageStats[resource as keyof UsageStats].used,
          limit: limit.limit === 'unlimited' ? 999999 : limit.limit
        };
      }
      return acc;
    }, {} as Partial<UsageStats>);

    setUsageStats(prev => ({ ...prev, ...newLimits }));
    setIsUpgradeModalOpen(false);
    toast.success(`Successfully upgraded to ${newPlan.name} plan!`);
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'free': return 'bg-gray-500';
      case 'professional': return 'bg-blue-600';
      case 'enterprise': return 'bg-purple-600';
      case 'ultimate': return 'bg-gradient-to-r from-yellow-500 to-orange-500';
      default: return 'bg-gray-500';
    }
  };

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'free': return Users;
      case 'professional': return Shield;
      case 'enterprise': return Crown;
      case 'ultimate': return Star;
      default: return Users;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <CreditCard className="w-8 h-8" />
            Subscription Management
          </h1>
          <p className="text-muted-foreground">
            Manage your plan and track usage across all premium features
          </p>
        </div>
        <Badge className={`${getTierColor(currentPlan?.tier || 'free')} text-white px-3 py-1`}>
          Current: {currentPlan?.name}
        </Badge>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full max-w-2xl grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="plans">Plans & Pricing</TabsTrigger>
          <TabsTrigger value="usage">Usage & Limits</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {/* Current Plan */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {currentPlan && (() => {
                          const TierIcon = getTierIcon(currentPlan.tier);
                          return <TierIcon className="w-6 h-6" />;
                        })()}
                        {currentPlan?.name} Plan
                      </CardTitle>
                      <CardDescription>
                        {currentPlan?.description}
                      </CardDescription>
                    </div>
                    <Badge className={`${getTierColor(currentPlan?.tier || 'free')} text-white`}>
                      {currentSubscription.status === 'trial' ? 'Trial' : 'Active'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>Next renewal</span>
                      <span className="font-medium">
                        {new Date(currentSubscription.renewsAt).toLocaleDateString()}
                      </span>
                    </div>
                    {currentSubscription.status === 'trial' && currentSubscription.trialEndsAt && (
                      <div className="flex items-center justify-between text-orange-600">
                        <span>Trial ends</span>
                        <span className="font-medium">
                          {new Date(currentSubscription.trialEndsAt).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                    <div className="flex gap-2">
                      <Button
                        onClick={() => upgradeToPlan('professional')}
                        disabled={currentPlan?.tier !== 'free'}
                      >
                        Upgrade Plan
                      </Button>
                      <Button variant="outline">Manage Billing</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Feature Comparison */}
              <Card>
                <CardHeader>
                  <CardTitle>Your Features</CardTitle>
                  <CardDescription>
                    Features available on your current plan
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {currentPlan?.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          feature.included ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                        }`}>
                          {feature.included ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className={`font-medium ${!feature.included ? 'text-gray-400' : ''}`}>
                              {feature.name}
                            </span>
                            {feature.premium && !feature.included && (
                              <Crown className="w-4 h-4 text-yellow-500" />
                            )}
                          </div>
                          <p className={`text-sm ${!feature.included ? 'text-gray-400' : 'text-muted-foreground'}`}>
                            {feature.description}
                          </p>
                        </div>
                        {!feature.included && (
                          <Button size="sm" variant="outline" onClick={() => upgradeToPlan('professional')}>
                            Upgrade
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Usage Summary */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Usage Summary</CardTitle>
                  <CardDescription>Current month usage</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(usageStats).map(([key, stats]) => {
                    const percentage = getUsagePercentage(stats.used, stats.limit);
                    const isUnlimited = stats.limit === 999999;

                    return (
                      <div key={key} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                          <span className={`font-medium ${getUsageColor(percentage)}`}>
                            {stats.used} / {isUnlimited ? '∞' : stats.limit}
                          </span>
                        </div>
                        <Progress
                          value={isUnlimited ? 5 : percentage}
                          className="h-2"
                        />
                        {percentage >= 90 && !isUnlimited && (
                          <div className="flex items-center gap-1 text-xs text-red-600">
                            <AlertTriangle className="w-3 h-3" />
                            Near limit - consider upgrading
                          </div>
                        )}
                      </div>
                    );
                  })}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Calendar className="w-4 h-4" />
                    View Billing History
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <CreditCard className="w-4 h-4" />
                    Update Payment Method
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <FileText className="w-4 h-4" />
                    Download Invoice
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="plans" className="mt-6">
          <div className="mb-6 text-center">
            <div className="inline-flex items-center bg-muted rounded-lg p-1">
              <Button
                variant={billingCycle === 'monthly' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setBillingCycle('monthly')}
              >
                Monthly
              </Button>
              <Button
                variant={billingCycle === 'yearly' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setBillingCycle('yearly')}
              >
                Yearly
                <Badge className="ml-2 bg-green-600 text-white">Save 17%</Badge>
              </Button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {subscriptionPlans.map((plan) => {
              const TierIcon = getTierIcon(plan.tier);
              const isCurrentPlan = currentPlan?.id === plan.id;

              return (
                <Card
                  key={plan.id}
                  className={`relative ${plan.popular ? 'ring-2 ring-primary scale-105' : ''} ${
                    isCurrentPlan ? 'bg-primary/5' : ''
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <Badge className="bg-primary text-white">Most Popular</Badge>
                    </div>
                  )}

                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <TierIcon className="w-6 h-6" />
                      <CardTitle className="text-lg">{plan.name}</CardTitle>
                    </div>
                    <div className="text-3xl font-bold">
                      {formatPrice(plan.price[billingCycle], billingCycle)}
                    </div>
                    <CardDescription>{plan.description}</CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <h4 className="font-medium text-sm">Features:</h4>
                      {plan.features.slice(0, 4).map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                          <span className={feature.included ? '' : 'text-gray-400'}>
                            {feature.name}
                          </span>
                        </div>
                      ))}
                      {plan.features.length > 4 && (
                        <div className="text-sm text-muted-foreground">
                          +{plan.features.length - 4} more features
                        </div>
                      )}
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-medium text-sm">Limits:</h4>
                      {plan.limitations.slice(0, 3).map((limit, index) => (
                        <div key={index} className="flex justify-between text-sm">
                          <span>{limit.resource}:</span>
                          <span className="font-medium">
                            {limit.limit === 'unlimited' ? '∞' : limit.limit} {limit.unit}
                          </span>
                        </div>
                      ))}
                    </div>

                    <Button
                      className="w-full"
                      variant={isCurrentPlan ? 'outline' : 'default'}
                      disabled={isCurrentPlan}
                      onClick={() => upgradeToPlan(plan.id)}
                    >
                      {isCurrentPlan ? 'Current Plan' :
                       plan.tier === 'free' ? 'Downgrade' : 'Upgrade'}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="usage" className="mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(usageStats).map(([key, stats]) => {
              const percentage = getUsagePercentage(stats.used, stats.limit);
              const isUnlimited = stats.limit === 999999;
              const resourceName = key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1');

              return (
                <Card key={key}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span>{resourceName}</span>
                      <Badge variant={percentage >= 90 && !isUnlimited ? 'destructive' : 'default'}>
                        {Math.round(percentage)}% used
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Used</span>
                        <span className="font-medium">
                          {stats.used} of {isUnlimited ? 'unlimited' : stats.limit}
                        </span>
                      </div>
                      <Progress value={isUnlimited ? 5 : percentage} className="h-3" />
                    </div>

                    {percentage >= 75 && !isUnlimited && (
                      <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <div className="flex items-center gap-2 text-yellow-800">
                          <AlertTriangle className="w-4 h-4" />
                          <span className="text-sm font-medium">
                            {percentage >= 90 ? 'Critical Usage' : 'High Usage'}
                          </span>
                        </div>
                        <p className="text-sm text-yellow-700 mt-1">
                          Consider upgrading your plan to avoid service interruption.
                        </p>
                        <Button size="sm" className="mt-2" onClick={() => upgradeToPlan('professional')}>
                          Upgrade Now
                        </Button>
                      </div>
                    )}

                    <div className="text-sm text-muted-foreground">
                      <div className="flex justify-between">
                        <span>Resets</span>
                        <span>Monthly</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Next reset</span>
                        <span>Nov 1, 2024</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="billing" className="mt-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Billing Information</CardTitle>
                <CardDescription>Manage your payment method and billing details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-8 h-8 text-gray-400" />
                    <div>
                      <div className="font-medium">•••• •••• •••• 4242</div>
                      <div className="text-sm text-muted-foreground">Expires 12/28</div>
                    </div>
                  </div>
                  <Button size="sm" variant="outline">Update</Button>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Next payment</span>
                    <span className="font-medium">
                      {currentPlan?.price[billingCycle] === 0
                        ? 'No payment required'
                        : `$${currentPlan?.price[billingCycle]} on ${new Date(currentSubscription.renewsAt).toLocaleDateString()}`
                      }
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Billing cycle</span>
                    <span className="font-medium capitalize">{billingCycle}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1">Update Payment</Button>
                  <Button variant="outline" className="flex-1">Change Cycle</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Invoices</CardTitle>
                <CardDescription>Download your billing history</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { date: '2024-10-01', amount: 49, status: 'Paid', invoice: 'INV-001' },
                    { date: '2024-09-01', amount: 49, status: 'Paid', invoice: 'INV-002' },
                    { date: '2024-08-01', amount: 49, status: 'Paid', invoice: 'INV-003' }
                  ].map((invoice, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">{invoice.invoice}</div>
                        <div className="text-sm text-muted-foreground">
                          {new Date(invoice.date).toLocaleDateString()}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">${invoice.amount}</div>
                        <Badge className="bg-green-600 text-white text-xs">
                          {invoice.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Upgrade Modal */}
      <Dialog open={isUpgradeModalOpen} onOpenChange={setIsUpgradeModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Upgrade Subscription</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {selectedPlan && (() => {
              const plan = subscriptionPlans.find(p => p.id === selectedPlan);
              if (!plan) return null;

              return (
                <>
                  <div className="text-center">
                    <div className="text-2xl font-bold mb-2">
                      {formatPrice(plan.price[billingCycle], billingCycle)}
                    </div>
                    <p className="text-muted-foreground">
                      Upgrade to {plan.name} plan
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-medium">You'll get access to:</h4>
                    {plan.features.filter(f => f.included && f.premium).slice(0, 3).map((feature, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-green-600" />
                        <span>{feature.name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setIsUpgradeModalOpen(false)} className="flex-1">
                      Cancel
                    </Button>
                    <Button onClick={confirmUpgrade} className="flex-1">
                      Confirm Upgrade
                    </Button>
                  </div>
                </>
              );
            })()}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SubscriptionManager;