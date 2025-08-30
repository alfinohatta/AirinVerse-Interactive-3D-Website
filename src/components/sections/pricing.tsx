import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const pricingTiers = [
  {
    title: 'Essential',
    price: '$499',
    period: 'one-time project',
    description: 'Perfect for new businesses and startups requiring fundamental IT setup and support.',
    features: [
      'Consultation & Basic Hardware Procurement', 
      'On-site Standard Installation (up to 5 devices)', 
      'Network Configuration & Setup',
      '30-Day Email & Ticketing Support'
    ],
    isFeatured: false,
  },
  {
    title: 'Professional',
    price: '$1,299',
    period: 'one-time project',
    description: 'Ideal for growing companies needing a comprehensive, secure, and scalable IT infrastructure.',
    features: [
      'Advanced Hardware Procurement & Logistics', 
      'Full-Suite On-site Installation', 
      'Advanced Network Security & Firewall Setup', 
      'Priority Phone & Email Support',
      'Employee Training Session (1 hour)'
    ],
    isFeatured: true,
  },
  {
    title: 'Enterprise',
    price: 'Custom',
    period: 'retained partnership',
    description: 'A bespoke solution for large organizations demanding dedicated, ongoing IT management.',
    features: [
      'Dedicated Account Manager & Procurement Plan', 
      'Custom Installation & Integration Projects', 
      '24/7 On-site & Remote Support', 
      'Full Security, Compliance & Auditing Suite',
      'Quarterly Strategic IT Reviews'
    ],
    isFeatured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="w-full py-20 md:py-32 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Transparent & Flexible Pricing</h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            We offer clear, value-driven plans to match your specific business requirements. Find the perfect fit for your IT needs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {pricingTiers.map((tier) => (
            <Card key={tier.title} className={`flex flex-col ${tier.isFeatured ? 'border-primary shadow-2xl scale-105' : ''}`}>
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-2xl font-headline mb-2">{tier.title}</CardTitle>
                 <p className="text-4xl font-bold">{tier.price}</p>
                <p className="text-sm text-muted-foreground">{tier.period}</p>
                <CardDescription className="pt-4">{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <ul className="space-y-4">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="mt-auto">
                <Button className="w-full" variant={tier.isFeatured ? 'default' : 'outline'}>
                  Select Plan
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
