import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Filter, X } from 'lucide-react';

interface AdvancedFiltersProps {
  onApplyFilters: (filters: any) => void;
}

const AdvancedFilters: React.FC<AdvancedFiltersProps> = ({ onApplyFilters }) => {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [filters, setFilters] = useState({
    companySize: [1, 500],
    hasEmail: true,
    hasPhone: true,
    hasWebsite: false,
    keywords: '',
    excludeKeywords: ''
  });

  const [activeKeywords, setActiveKeywords] = useState<string[]>([]);

  const addKeyword = () => {
    if (filters.keywords.trim() && !activeKeywords.includes(filters.keywords.trim())) {
      setActiveKeywords([...activeKeywords, filters.keywords.trim()]);
      setFilters({...filters, keywords: ''});
    }
  };

  const removeKeyword = (keyword: string) => {
    setActiveKeywords(activeKeywords.filter(k => k !== keyword));
  };

  if (!showAdvanced) {
    return (
      <Button
        variant="outline"
        onClick={() => setShowAdvanced(true)}
        className="w-full mt-4"
      >
        <Filter className="w-4 h-4 mr-2" />
        Advanced Filters
      </Button>
    );
  }

  return (
    <Card className="p-4 mt-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">Advanced Filters</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowAdvanced(false)}
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      <div className="space-y-4">
        <div>
          <Label>Company Size (employees)</Label>
          <div className="px-2 py-4">
            <Slider
              value={filters.companySize}
              onValueChange={(value) => setFilters({...filters, companySize: value})}
              max={1000}
              min={1}
              step={10}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-500 mt-1">
              <span>{filters.companySize[0]}</span>
              <span>{filters.companySize[1]}+</span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Has Email Address</Label>
            <Switch
              checked={filters.hasEmail}
              onCheckedChange={(checked) => setFilters({...filters, hasEmail: checked})}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <Label>Has Phone Number</Label>
            <Switch
              checked={filters.hasPhone}
              onCheckedChange={(checked) => setFilters({...filters, hasPhone: checked})}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <Label>Has Website</Label>
            <Switch
              checked={filters.hasWebsite}
              onCheckedChange={(checked) => setFilters({...filters, hasWebsite: checked})}
            />
          </div>
        </div>

        <div>
          <Label>Include Keywords</Label>
          <div className="flex gap-2 mt-1">
            <Input
              value={filters.keywords}
              onChange={(e) => setFilters({...filters, keywords: e.target.value})}
              placeholder="Enter keyword..."
              onKeyPress={(e) => e.key === 'Enter' && addKeyword()}
            />
            <Button onClick={addKeyword} size="sm">Add</Button>
          </div>
          {activeKeywords.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {activeKeywords.map(keyword => (
                <Badge key={keyword} variant="secondary" className="cursor-pointer" onClick={() => removeKeyword(keyword)}>
                  {keyword} <X className="w-3 h-3 ml-1" />
                </Badge>
              ))}
            </div>
          )}
        </div>

        <div>
          <Label>Exclude Keywords</Label>
          <Input
            value={filters.excludeKeywords}
            onChange={(e) => setFilters({...filters, excludeKeywords: e.target.value})}
            placeholder="Words to exclude..."
          />
        </div>

        <Button
          onClick={() => onApplyFilters({...filters, keywords: activeKeywords})}
          className="w-full"
        >
          Apply Advanced Filters
        </Button>
      </div>
    </Card>
  );
};

export default AdvancedFilters;