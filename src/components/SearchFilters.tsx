import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Search, MapPin, Globe } from 'lucide-react';
import AdvancedFilters from './AdvancedFilters';
import IndustryInput from './IndustryInput';


interface SearchFiltersProps {
  onSearch: (filters: SearchFilters) => void;
  loading?: boolean;
}

export interface SearchFilters {
  country: string;
  city: string;
  zone: string;
  industry: string;
}

const SearchFilters: React.FC<SearchFiltersProps> = ({ onSearch, loading }) => {
  const [filters, setFilters] = useState<SearchFilters>({
    country: '',
    city: '',
    zone: '',
    industry: ''
  });

  const countries = ['United States', 'Canada', 'United Kingdom', 'Germany', 'France', 'Australia'];
  const cities = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia'];
  const zones = ['Downtown', 'Business District', 'Industrial Area', 'Suburbs', 'Tech Hub'];
  const industries = ['Technology', 'Healthcare', 'Finance', 'Retail', 'Manufacturing', 'Real Estate'];

  const handleSearch = () => {
    onSearch(filters);
  };

  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Search className="w-5 h-5 text-blue-600" />
        <h2 className="text-lg font-semibold">Search Criteria</h2>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor="country" className="flex items-center gap-2">
            <Globe className="w-4 h-4" />
            Country
          </Label>
          <Select value={filters.country} onValueChange={(value) => setFilters({...filters, country: value})}>
            <SelectTrigger>
              <SelectValue placeholder="Select country" />
            </SelectTrigger>
            <SelectContent>
              {countries.map(country => (
                <SelectItem key={country} value={country}>{country}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="city" className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            City
          </Label>
          <Select value={filters.city} onValueChange={(value) => setFilters({...filters, city: value})}>
            <SelectTrigger>
              <SelectValue placeholder="Select city" />
            </SelectTrigger>
            <SelectContent>
              {cities.map(city => (
                <SelectItem key={city} value={city}>{city}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="zone">Zone</Label>
          <Select value={filters.zone} onValueChange={(value) => setFilters({...filters, zone: value})}>
            <SelectTrigger>
              <SelectValue placeholder="Select zone" />
            </SelectTrigger>
            <SelectContent>
              {zones.map(zone => (
                <SelectItem key={zone} value={zone}>{zone}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <IndustryInput
          value={filters.industry}
          onChange={(value) => setFilters({...filters, industry: value})}
        />

        <Button 
          onClick={handleSearch} 
          className="w-full bg-blue-600 hover:bg-blue-700"
          disabled={loading}
        >
          {loading ? 'Searching...' : 'Search Leads'}
        </Button>
        
        <AdvancedFilters onApplyFilters={(advFilters) => console.log('Advanced filters:', advFilters)} />
      </div>
    </Card>
  );
};

export default SearchFilters;