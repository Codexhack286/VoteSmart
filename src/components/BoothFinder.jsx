import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { MapPin, Search, Navigation } from 'lucide-react';

// Fix default marker icon paths that Leaflet bundles incorrectly with bundlers
const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});
L.Marker.prototype.options.icon = defaultIcon;

// Helper component to re-center the map when coordinates change
function RecenterMap({ lat, lon }) {
  const map = useMap();
  useEffect(() => {
    if (lat && lon) {
      map.setView([lat, lon], 13);
    }
  }, [lat, lon, map]);
  return null;
}

RecenterMap.propTypes = {
  lat: PropTypes.number.isRequired,
  lon: PropTypes.number.isRequired,
};

export default function BoothFinder() {
  const [pincode, setPincode] = useState('');
  const [coords, setCoords] = useState(null);
  const [locationLabel, setLocationLabel] = useState('');
  const [error, setError] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  // Default center: New Delhi
  const defaultCenter = [28.6139, 77.209];

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode)) {
      setError('Please enter a valid 6-digit pincode');
      return;
    }
    setError('');
    setIsSearching(true);

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?q=${pincode}+India&format=json&limit=1`
      );
      const data = await response.json();

      if (data.length === 0) {
        setError('No location found for this pincode. Try a different one.');
        setCoords(null);
        setLocationLabel('');
      } else {
        const { lat, lon, display_name } = data[0];
        setCoords({ lat: parseFloat(lat), lon: parseFloat(lon) });
        setLocationLabel(display_name);
      }
    } catch (err) {
      console.error('Geocoding error:', err);
      setError('Failed to look up location. Please check your connection and try again.');
    } finally {
      setIsSearching(false);
    }
  };

  const center = coords ? [coords.lat, coords.lon] : defaultCenter;

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl overflow-hidden shadow-md border border-slate-100">
      <div className="p-6 bg-white border-b border-slate-100">
        <h2 className="text-xl font-bold text-[#1B3A6B] flex items-center gap-2 mb-2">
          <MapPin className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />
          Find Your Polling Booth
        </h2>
        <p className="text-sm text-slate-500 mb-6">
          Enter your 6-digit area pincode to locate the nearest polling station.
        </p>

        <form onSubmit={handleSearch} className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" aria-hidden="true" />
            <input
              type="text"
              value={pincode}
              onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="Enter Pincode (e.g. 110001)"
              className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#2563EB] focus:border-transparent transition-all outline-none text-slate-700"
              disabled={isSearching}
            />
          </div>
          <button
            type="submit"
            disabled={isSearching}
            className="px-6 py-2.5 bg-[#2563EB] text-white font-medium rounded-xl hover:bg-blue-700 disabled:opacity-50 transition-colors flex items-center gap-2 shrink-0 shadow-sm"
          >
            <Navigation className="w-4 h-4" aria-hidden="true" />
            {isSearching ? 'Searching…' : 'Search'}
          </button>
        </form>
        {error && <p className="mt-2 text-xs text-red-500 font-medium">{error}</p>}
      </div>

      <div className="flex-1 relative min-h-[400px]">
        <MapContainer
          center={center}
          zoom={coords ? 13 : 5}
          scrollWheelZoom
          className="absolute inset-0 w-full h-full z-0"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {coords && (
            <>
              <RecenterMap lat={coords.lat} lon={coords.lon} />
              <Marker position={[coords.lat, coords.lon]}>
                <Popup>
                  <div className="text-sm">
                    <p className="font-semibold text-slate-800">Polling area for {pincode}</p>
                    <p className="text-slate-500 text-xs mt-1">{locationLabel}</p>
                  </div>
                </Popup>
              </Marker>
            </>
          )}
        </MapContainer>
      </div>
    </div>
  );
}
