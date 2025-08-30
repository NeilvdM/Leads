import React from 'react';
import { Card } from '@/components/ui/card';
import { MapPin, Zap } from 'lucide-react';

interface MapViewProps {
  results: any[];
  loading?: boolean;
}

const MapView: React.FC<MapViewProps> = ({ results, loading }) => {
  return (
    <Card className="h-full min-h-[500px] relative overflow-hidden">
      {/* Map Header */}
      <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-blue-600" />
          <span className="font-medium">{results.length} Results Found</span>
        </div>
      </div>

      {/* Map Background */}
      <div 
        className="w-full h-full bg-cover bg-center relative"
        style={{
          backgroundImage: `url('https://d64gsuwffb70l.cloudfront.net/68ad2480c3c0ea9e0b9c713f_1756177583597_c9da760f.webp')`
        }}
      >
        {/* Map Overlay */}
        <div className="absolute inset-0 bg-blue-900/20"></div>
        
        {/* Mock Map Markers */}
        {!loading && results.length > 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="grid grid-cols-3 gap-8">
              {results.slice(0, 9).map((result, index) => (
                <div
                  key={index}
                  className="relative group cursor-pointer"
                  style={{
                    left: `${Math.random() * 200 - 100}px`,
                    top: `${Math.random() * 200 - 100}px`
                  }}
                >
                  <div className="w-8 h-8 bg-red-500 rounded-full border-2 border-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform">
                    <MapPin className="w-4 h-4 text-white" />
                  </div>
                  
                  {/* Hover Card */}
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white rounded-lg shadow-xl p-3 min-w-[200px] z-20">
                    <h4 className="font-semibold text-sm">{result.name}</h4>
                    <p className="text-xs text-gray-600">{result.address}</p>
                    <p className="text-xs text-blue-600">{result.industry}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 flex items-center gap-3">
              <Zap className="w-5 h-5 text-blue-600 animate-pulse" />
              <span className="text-gray-700">Searching locations...</span>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && results.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-white/90 backdrop-blur-sm rounded-lg p-6 text-center">
              <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-700">No Results Yet</h3>
              <p className="text-sm text-gray-500">Use the search filters to find leads</p>
            </div>
          </div>
        )}
      </div>

      {/* Map Controls */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-2">
        <button className="w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center hover:bg-gray-50">
          <span className="text-lg font-bold">+</span>
        </button>
        <button className="w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center hover:bg-gray-50">
          <span className="text-lg font-bold">−</span>
        </button>
      </div>
    </Card>
  );
};

export default MapView;