import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Search, Target, Database, TrendingUp } from 'lucide-react';

interface DashboardHeaderProps {
  totalResults: number;
  searchesCount: number;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ totalResults, searchesCount }) => {
  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative px-8 py-12">
          <div className="max-w-4xl">
            <h1 className="text-4xl font-bold mb-4">
              Lead Generation Platform
            </h1>
            <p className="text-xl text-blue-100 mb-6">
              Transform Google Maps data into actionable business intelligence. 
              Search, discover, and export high-quality leads with precision targeting.
            </p>
            <div className="flex flex-wrap gap-4">
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <Target className="w-4 h-4 mr-2" />
                Smart Targeting
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <Database className="w-4 h-4 mr-2" />
                Real-time Data
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                <TrendingUp className="w-4 h-4 mr-2" />
                Export Ready
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Search className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{searchesCount}</h3>
              <p className="text-gray-600">Total Searches</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{totalResults}</h3>
              <p className="text-gray-600">Leads Found</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Database className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">98%</h3>
              <p className="text-gray-600">Data Accuracy</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default DashboardHeader;