// Google Maps API configuration and utilities
export const GOOGLE_MAPS_CONFIG = {
  PLACES_API_KEY: 'AIzaSyCY6hDw4zDx6zyYIss05ZFdTSyHWYmLT6k',
  MAPS_JS_API_KEY: 'AIzaSyCY6hDw4zDx6zyYIss05ZFdTSyHWYmLT6k',
  LIBRARIES: ['places', 'geometry'] as const,
};

export interface PlaceSearchResult {
  place_id: string;
  name: string;
  formatted_address: string;
  geometry: {
    location: {
      lat: number;
      lng: number;
    };
  };
  types: string[];
  rating?: number;
  user_ratings_total?: number;
  business_status?: string;
  formatted_phone_number?: string;
  website?: string;
  opening_hours?: {
    open_now: boolean;
    weekday_text: string[];
  };
}

export class GoogleMapsService {
  private placesService: google.maps.places.PlacesService | null = null;
  private map: google.maps.Map | null = null;

  constructor() {
    this.initializeMap();
  }

  private async initializeMap() {
    if (typeof google === 'undefined') {
      await this.loadGoogleMapsScript();
    }
    
    // Create a hidden div for the map (required for PlacesService)
    const mapDiv = document.createElement('div');
    mapDiv.style.display = 'none';
    document.body.appendChild(mapDiv);
    
    this.map = new google.maps.Map(mapDiv, {
      center: { lat: 40.7128, lng: -74.0060 }, // NYC default
      zoom: 10
    });
    
    this.placesService = new google.maps.places.PlacesService(this.map);
  }

  private loadGoogleMapsScript(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (typeof google !== 'undefined') {
        resolve();
        return;
      }

      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_CONFIG.MAPS_JS_API_KEY}&libraries=${GOOGLE_MAPS_CONFIG.LIBRARIES.join(',')}`;
      script.async = true;
      script.defer = true;
      
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Failed to load Google Maps script'));
      
      document.head.appendChild(script);
    });
  }

  async searchPlacesByIndustry(
    location: string,
    industry: string,
    radius: number = 5000
  ): Promise<PlaceSearchResult[]> {
    if (!this.placesService) {
      await this.initializeMap();
    }

    return new Promise((resolve, reject) => {
      const geocoder = new google.maps.Geocoder();
      
      geocoder.geocode({ address: location }, (results, status) => {
        if (status === 'OK' && results && results[0]) {
          const locationLatLng = results[0].geometry.location;
          
          const request: google.maps.places.PlaceSearchRequest = {
            location: locationLatLng,
            radius: radius,
            keyword: industry,
            type: 'establishment'
          };

          this.placesService!.nearbySearch(request, (results, status) => {
            if (status === google.maps.places.PlacesServiceStatus.OK && results) {
              const formattedResults: PlaceSearchResult[] = results.map(place => ({
                place_id: place.place_id!,
                name: place.name!,
                formatted_address: place.vicinity || '',
                geometry: {
                  location: {
                    lat: place.geometry!.location!.lat(),
                    lng: place.geometry!.location!.lng()
                  }
                },
                types: place.types || [],
                rating: place.rating,
                user_ratings_total: place.user_ratings_total,
                business_status: place.business_status
              }));
              
              resolve(formattedResults);
            } else {
              reject(new Error(`Places search failed: ${status}`));
            }
          });
        } else {
          reject(new Error(`Geocoding failed: ${status}`));
        }
      });
    });
  }
}

export const googleMapsService = new GoogleMapsService();