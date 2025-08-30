import React, { useState, useRef, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Building, ChevronDown } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface IndustryInputProps {
  value: string;
  onChange: (value: string) => void;
}

const IndustryInput: React.FC<IndustryInputProps> = ({ value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const predefinedIndustries = [
    'Technology', 'Healthcare', 'Finance', 'Retail', 'Manufacturing', 
    'Real Estate', 'Education', 'Hospitality', 'Construction', 'Automotive',
    'Food & Beverage', 'Entertainment', 'Legal Services', 'Consulting',
    'Marketing & Advertising', 'Transportation', 'Energy', 'Agriculture'
  ];

  const filteredIndustries = predefinedIndustries.filter(industry =>
    industry.toLowerCase().includes(inputValue.toLowerCase())
  );

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    onChange(newValue);
    setIsOpen(true);
  };

  const handleSelectIndustry = (industry: string) => {
    setInputValue(industry);
    onChange(industry);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <Label htmlFor="industry" className="flex items-center gap-2 mb-2">
        <Building className="w-4 h-4" />
        Industry
      </Label>
      
      <div className="relative">
        <Input
          ref={inputRef}
          value={inputValue}
          onChange={handleInputChange}
          onFocus={() => setIsOpen(true)}
          placeholder="Type or select industry..."
          className="pr-8"
        />
        <ChevronDown 
          className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        />
      </div>

      {isOpen && (
        <Card className="absolute z-50 w-full mt-1 max-h-48 overflow-y-auto border shadow-lg bg-white">
          {filteredIndustries.length > 0 ? (
            filteredIndustries.map((industry) => (
              <div
                key={industry}
                className="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                onClick={() => handleSelectIndustry(industry)}
              >
                {industry}
              </div>
            ))
          ) : (
            <div className="px-3 py-2 text-sm text-gray-500">
              No matching industries found
            </div>
          )}
        </Card>
      )}
    </div>
  );
};

export default IndustryInput;