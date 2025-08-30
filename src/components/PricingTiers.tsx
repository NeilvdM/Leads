import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Crown, Zap, Building } from 'lucide-react';

interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  searchLimit: number;
  exportLimit: number;
  popular?: boolean;
  icon: React.ReactNode;
}

const pricingTiers: PricingTier[] = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for getting started',
    features: [
      '10 searches per month',
      '5 exports per month',
      'Basic search filters',
      'Email support'
    ],
    searchLimit: 10,
    exportLimit: 5,
    icon: <Zap className="w-5 h-5" />
  },
  {
    name: 'Pro',
    price: '$29',
    description: 'For growing businesses',
    features: [
      '100 searches per month',
      '50 exports per month',
      'Advanced filters',
      'Priority support',
      'API access',
      'Custom integrations'
    ],
    searchLimit: 100,
    exportLimit: 50,
    popular: true,
    icon: <Crown className="w-5 h-5" />
  },
  {
    name: 'Enterprise',
    price: '$99',
    description: 'For large organizations',
    features: [
      'Unlimited searches',
      'Unlimited exports',
      'All advanced features',
      '24/7 dedicated support',
      'Custom API limits',
      'White-label options',
      'Team management'
    ],
    searchLimit: 999999,
    exportLimit: 999999,
    icon: <Building className="w-5 h-5" />
  }
];

interface PricingTiersProps {
  currentTier?: string;
  onUpgrade?: (tier: string) => void;
}

const PricingTiers: React.FC<PricingTiersProps> = ({ currentTier = 'free', onUpgrade }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
      {pricingTiers.map((tier) => (
        <Card 
          key={tier.name}
          className={`relative p-6 ${tier.popular ? 'ring-2 ring-blue-500 scale-105' : ''} ${
            currentTier.toLowerCase() === tier.name.toLowerCase() ? 'bg-blue-50 border-blue-200' : ''
          }`}
        >
          {tier.popular && (
            <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-500">
              Most Popular
            </Badge>
          )}
          
          <div className="text-center mb-6">
            <div className="flex items-center justify-center mb-2">
              {tier.icon}
              <h3 className="text-xl font-bold ml-2">{tier.name}</h3>
            </div>
            <div className="text-3xl font-bold text-gray-900">
              {tier.price}
              <span className="text-sm font-normal text-gray-500">/month</span>
            </div>
            <p className="text-gray-600 mt-2">{tier.description}</p>
          </div>

          <ul className="space-y-3 mb-6">
            {tier.features.map((feature, index) => (
              <li key={index} className="flex items-center">
                <Check className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                <span className="text-sm">{feature}</span>
              </li>
            ))}
          </ul>

          <Button 
            className={`w-full ${
              currentTier.toLowerCase() === tier.name.toLowerCase() 
                ? 'bg-gray-400 cursor-not-allowed' 
                : tier.popular 
                  ? 'bg-blue-600 hover:bg-blue-700' 
                  : 'bg-gray-600 hover:bg-gray-700'
            }`}
            onClick={() => onUpgrade && onUpgrade(tier.name.toLowerCase())}
            disabled={currentTier.toLowerCase() === tier.name.toLowerCase()}
          >
            {currentTier.toLowerCase() === tier.name.toLowerCase() 
              ? 'Current Plan' 
              : `Upgrade to ${tier.name}`
            }
          </Button>
        </Card>
      ))}
    </div>
  );
};

export default PricingTiers;