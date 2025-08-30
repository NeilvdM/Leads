import { useState, useCallback } from 'react';
import { SearchFilters } from '@/components/SearchFilters';
import { googleMapsService, PlaceSearchResult } from '@/lib/googleMaps';
interface Lead {
  id: string;
  name: string;
  address: string;
  email: string;
  phone: string;
  website: string;
  industry: string;
  image: string;
  lat?: number;
  lng?: number;
  rating?: number;
  business_status?: string;
}

// Mock data for demonstration
const mockLeads: Lead[] = [
  {
    id: '1',
    name: 'TechCorp Solutions',
    address: '123 Innovation Drive, San Francisco, CA 94105',
    email: 'contact@techcorp.com',
    phone: '+1 (555) 123-4567',
    website: 'https://techcorp.com',
    industry: 'Technology',
    image: 'https://d64gsuwffb70l.cloudfront.net/68ad2480c3c0ea9e0b9c713f_1756177588521_a7c34401.webp'
  },
  {
    id: '2',
    name: 'HealthFirst Medical',
    address: '456 Wellness Blvd, New York, NY 10001',
    email: 'info@healthfirst.com',
    phone: '+1 (555) 234-5678',
    website: 'https://healthfirst.com',
    industry: 'Healthcare',
    image: 'https://d64gsuwffb70l.cloudfront.net/68ad2480c3c0ea9e0b9c713f_1756177590417_883f6e99.webp'
  },
  {
    id: '3',
    name: 'Global Finance Group',
    address: '789 Wall Street, New York, NY 10005',
    email: 'hello@globalfinance.com',
    phone: '+1 (555) 345-6789',
    website: 'https://globalfinance.com',
    industry: 'Finance',
    image: 'https://d64gsuwffb70l.cloudfront.net/68ad2480c3c0ea9e0b9c713f_1756177592333_971d23e2.webp'
  },
  {
    id: '4',
    name: 'RetailMax Stores',
    address: '321 Commerce Ave, Chicago, IL 60601',
    email: 'support@retailmax.com',
    phone: '+1 (555) 456-7890',
    website: 'https://retailmax.com',
    industry: 'Retail',
    image: 'https://d64gsuwffb70l.cloudfront.net/68ad2480c3c0ea9e0b9c713f_1756177594350_72cf7b6f.webp'
  },
  {
    id: '5',
    name: 'Manufacturing Pro',
    address: '654 Industrial Pkwy, Detroit, MI 48201',
    email: 'orders@mfgpro.com',
    phone: '+1 (555) 567-8901',
    website: 'https://mfgpro.com',
    industry: 'Manufacturing',
    image: 'https://d64gsuwffb70l.cloudfront.net/68ad2480c3c0ea9e0b9c713f_1756177596157_0050bb91.webp'
  },
  {
    id: '6',
    name: 'Prime Properties',
    address: '987 Realty Row, Miami, FL 33101',
    email: 'sales@primeprops.com',
    phone: '+1 (555) 678-9012',
    website: 'https://primeprops.com',
    industry: 'Real Estate',
    image: 'https://d64gsuwffb70l.cloudfront.net/68ad2480c3c0ea9e0b9c713f_1756177598161_e6c8be29.webp'
  },
  {
    id: '7',
    name: 'Digital Marketing Hub',
    address: '147 Creative Circle, Austin, TX 78701',
    email: 'team@digitalhub.com',
    phone: '+1 (555) 789-0123',
    website: 'https://digitalhub.com',
    industry: 'Technology',
    image: 'https://d64gsuwffb70l.cloudfront.net/68ad2480c3c0ea9e0b9c713f_1756177600045_a6bb3f75.webp'
  },
  {
    id: '8',
    name: 'Wellness Center Plus',
    address: '258 Health Street, Seattle, WA 98101',
    email: 'care@wellnessplus.com',
    phone: '+1 (555) 890-1234',
    website: 'https://wellnessplus.com',
    industry: 'Healthcare',
    image: 'https://d64gsuwffb70l.cloudfront.net/68ad2480c3c0ea9e0b9c713f_1756177602142_410d8e08.webp'
  }
];

export const useLeadSearch = () => {
  const [results, setResults] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchCount, setSearchCount] = useState(0);

  const searchLeads = useCallback(async (filters: SearchFilters) => {
    setLoading(true);
    
    try {
      // Try Google Maps API first if location and industry are provided
      if (filters.city && filters.industry) {
        const location = `${filters.city}${filters.country ? ', ' + filters.country : ''}`;
        
        try {
          const placesResults = await googleMapsService.searchPlacesByIndustry(
            location,
            filters.industry,
            10000 // 10km radius
          );
          
          // Convert Places API results to Lead format
          const googleLeads: Lead[] = placesResults.map((place, index) => ({
            id: place.place_id,
            name: place.name,
            address: place.formatted_address,
            email: `info@${place.name.toLowerCase().replace(/\s+/g, '')}.com`,
            phone: place.formatted_phone_number || '+1 (555) 000-0000',
            website: place.website || `https://${place.name.toLowerCase().replace(/\s+/g, '')}.com`,
            industry: filters.industry,
            image: `https://d64gsuwffb70l.cloudfront.net/68ad2480c3c0ea9e0b9c713f_${Date.now()}_${Math.random().toString(36).substr(2, 8)}.webp`,
            lat: place.geometry.location.lat,
            lng: place.geometry.location.lng,
            rating: place.rating,
            business_status: place.business_status
          }));
          
          setResults(googleLeads);
          setSearchCount(prev => prev + 1);
          setLoading(false);
          return;
        } catch (error) {
          console.warn('Google Maps API failed, falling back to mock data:', error);
        }
      }
      
      // Fallback to mock data
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      let filteredResults = mockLeads;
      
      if (filters.industry) {
        filteredResults = filteredResults.filter(lead => 
          lead.industry.toLowerCase().includes(filters.industry.toLowerCase())
        );
      }
      
      setResults(filteredResults);
      setSearchCount(prev => prev + 1);
    } catch (error) {
      console.error('Search failed:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    results,
    loading,
    searchCount,
    searchLeads
  };
};