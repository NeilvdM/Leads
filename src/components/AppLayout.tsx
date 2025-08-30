import React, { useState } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { useIsMobile } from '@/hooks/use-mobile';
import { useLeadSearch } from '@/hooks/useLeadSearch';
import DashboardHeader from './DashboardHeader';
import SearchFilters from './SearchFilters';
import MapView from './MapView';
import ResultsList from './ResultsList';
import UserAccountStatus from './UserAccountStatus';
import PricingTiers from './PricingTiers';

const AppLayout: React.FC = () => {
  const { sidebarOpen, toggleSidebar } = useAppContext();
  const isMobile = useIsMobile();
  const { results, loading, searchCount, searchLeads } = useLeadSearch();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <DashboardHeader 
          totalResults={results.length} 
          searchesCount={searchCount}
        />
        
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Search Filters - Left Sidebar */}
          <div className="lg:col-span-1">
            <UserAccountStatus 
              searchesUsed={searchCount}
              searchLimit={100}
              exportsUsed={5}
              exportLimit={20}
              tier="pro"
            />
            <SearchFilters onSearch={searchLeads} loading={loading} />
          </div>
          
          {/* Map and Results - Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Map View */}
            <div className="h-[500px]">
              <MapView results={results} loading={loading} />
            </div>
            
            {/* Results List */}
            <ResultsList results={results} loading={loading} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppLayout;
