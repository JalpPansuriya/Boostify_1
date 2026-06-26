import Navbar from '@/components/layout/Navbar';
import { Button } from '@/components/ui/Button';
import { FiCheck } from 'react-icons/fi';

export default function PricingPage() {
  const plans = [
    { name: 'Starter', price: '$0', features: ['GPT-5 Access', '5 Workflows', 'Basic Dashboard'] },
    { name: 'Pro', price: '$49', features: ['Unlimited Workflows', 'Advanced Analytics', 'Priority Support', 'Custom Agents'], featured: true },
    { name: 'Enterprise', price: 'Custom', features: ['SLA Guarantee', 'Dedicated Manager', 'On-premise Deployment'] }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="font-display text-5xl mb-4">Simple, Transparent Pricing</h1>
          <p className="text-muted-foreground">Choose the plan that fits your automation needs.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div key={plan.name} className={`p-8 rounded-2xl border ${plan.featured ? 'border-accent ring-1 ring-accent' : 'border-border'} flex flex-col`}>
              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <div className="text-4xl font-display mb-6">{plan.price}<span className="text-sm text-muted-foreground">/mo</span></div>
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <FiCheck className="text-accent" /> {f}
                  </li>
                ))}
              </ul>
              <Button variant={plan.featured ? 'accent' : 'outline'} className="w-full">
                Get Started
              </Button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}