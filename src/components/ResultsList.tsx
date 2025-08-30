import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Download, Building, Phone, Mail, Globe, MapPin } from 'lucide-react';

interface Lead {
  id: string;
  name: string;
  address: string;
  email: string;
  phone: string;
  website: string;
  industry: string;
  image: string;
}

interface ResultsListProps {
  results: Lead[];
  loading?: boolean;
}

const ResultsList: React.FC<ResultsListProps> = ({ results, loading }) => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const toggleSelection = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const selectAll = () => {
    if (selectedIds.size === results.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(results.map(r => r.id)));
    }
  };

  const exportToCSV = () => {
    const selectedResults = results.filter(r => selectedIds.has(r.id));
    const csvContent = [
      ['Company Name', 'Address', 'Email', 'Phone', 'Website', 'Industry'],
      ...selectedResults.map(r => [r.name, r.address, r.email, r.phone, r.website, r.industry])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'leads.csv';
    a.click();
  };

  if (loading) {
    return (
      <Card className="p-6">
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="flex gap-4">
                <div className="w-16 h-16 bg-gray-200 rounded-lg"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <h2 className="text-lg font-semibold">Search Results ({results.length})</h2>
          <Button
            variant="outline"
            size="sm"
            onClick={selectAll}
            className="text-sm"
          >
            {selectedIds.size === results.length ? 'Deselect All' : 'Select All'}
          </Button>
        </div>
        
        {selectedIds.size > 0 && (
          <Button onClick={exportToCSV} className="bg-green-600 hover:bg-green-700">
            <Download className="w-4 h-4 mr-2" />
            Export CSV ({selectedIds.size})
          </Button>
        )}
      </div>

      <div className="space-y-4 max-h-[600px] overflow-y-auto">
        {results.map((lead) => (
          <div key={lead.id} className="flex items-start gap-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors">
            <Checkbox
              checked={selectedIds.has(lead.id)}
              onCheckedChange={() => toggleSelection(lead.id)}
            />
            
            <img
              src={lead.image}
              alt={lead.name}
              className="w-16 h-16 rounded-lg object-cover"
            />
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900 truncate">{lead.name}</h3>
                  <Badge variant="secondary" className="mt-1">
                    <Building className="w-3 h-3 mr-1" />
                    {lead.industry}
                  </Badge>
                </div>
              </div>
              
              <div className="mt-3 space-y-1 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span className="truncate">{lead.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <a href={`mailto:${lead.email}`} className="text-blue-600 hover:underline truncate">
                    {lead.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <a href={`tel:${lead.phone}`} className="text-blue-600 hover:underline">
                    {lead.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  <a href={lead.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline truncate">
                    {lead.website}
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default ResultsList;