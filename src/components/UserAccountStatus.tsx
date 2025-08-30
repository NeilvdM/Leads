import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Crown, Search, Download, AlertTriangle } from 'lucide-react';

interface UserAccountStatusProps {
  searchesUsed: number;
  searchLimit: number;
  exportsUsed: number;
  exportLimit: number;
  tier: 'free' | 'pro' | 'enterprise';
}

const UserAccountStatus: React.FC<UserAccountStatusProps> = ({
  searchesUsed,
  searchLimit,
  exportsUsed,
  exportLimit,
  tier
}) => {
  const searchPercentage = (searchesUsed / searchLimit) * 100;
  const exportPercentage = (exportsUsed / exportLimit) * 100;
  
  const tierColors = {
    free: 'bg-gray-500',
    pro: 'bg-blue-500',
    enterprise: 'bg-purple-500'
  };

  const tierLabels = {
    free: 'Free',
    pro: 'Pro',
    enterprise: 'Enterprise'
  };

  const isNearLimit = searchPercentage > 80 || exportPercentage > 80;

  return (
    <Card className="p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Crown className="w-4 h-4" />
          <span className="font-semibold">Account Status</span>
        </div>
        <Badge className={tierColors[tier]}>
          {tierLabels[tier]}
        </Badge>
      </div>

      <div className="space-y-3">
        {/* Search Usage */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <Search className="w-3 h-3" />
              <span className="text-sm">Searches</span>
            </div>
            <span className="text-xs text-gray-600">
              {searchesUsed}/{searchLimit}
            </span>
          </div>
          <Progress value={searchPercentage} className="h-2" />
        </div>

        {/* Export Usage */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <Download className="w-3 h-3" />
              <span className="text-sm">Exports</span>
            </div>
            <span className="text-xs text-gray-600">
              {exportsUsed}/{exportLimit}
            </span>
          </div>
          <Progress value={exportPercentage} className="h-2" />
        </div>

        {/* Warning for near limits */}
        {isNearLimit && (
          <div className="flex items-center gap-2 p-2 bg-yellow-50 rounded-md">
            <AlertTriangle className="w-4 h-4 text-yellow-600" />
            <span className="text-xs text-yellow-700">
              Approaching usage limits. Consider upgrading.
            </span>
          </div>
        )}
      </div>
    </Card>
  );
};

export default UserAccountStatus;