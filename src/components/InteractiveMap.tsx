import React, { useState, useRef, useEffect } from 'react';
import { CivicIssue, Hotspot, IssueCategory } from '../types';
import { CATEGORY_DETAILS, INDIAN_LOCATIONS } from '../utils';
import { 
  Plus, Minus, RotateCcw, Search, MapPin, AlertTriangle, 
  Layers, Compass, Activity, Eye, EyeOff, Radio, Droplets, Info
} from 'lucide-react';

interface InteractiveMapProps {
  issues: CivicIssue[];
  hotspots: Hotspot[];
  selectedCity: string;
  onSelectIssue?: (issue: CivicIssue) => void;
  onSelectHotspot?: (hotspot: Hotspot) => void;
}

interface MapRegion {
  name: string;
  lat: number;
  lng: number;
  description: string;
}

export default function InteractiveMap({ 
  issues, 
  hotspots, 
  selectedCity,
  onSelectIssue,
  onSelectHotspot
}: InteractiveMapProps) {
  // Map dimensions
  const mapWidth = 600;
  const mapHeight = 400;

  // Layer toggles
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [showIssues, setShowIssues] = useState(true);
  const [showAIScanner, setShowAIScanner] = useState(true);
  const [showDrainage, setShowDrainage] = useState(false);

  // Zoom and pan state
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // Mouse HUD coords tracking
  const [hoverCoords, setHoverCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [isMouseOverMap, setIsMouseOverMap] = useState(false);

  // Search and Focus
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFeedback, setSearchFeedback] = useState<string | null>(null);
  const [focusedLocation, setFocusedLocation] = useState<{ x: number; y: number } | null>(null);

  // Selected item inside the map view
  const [hoveredItem, setHoveredItem] = useState<{
    type: 'issue' | 'hotspot';
    title: string;
    details: string;
    severity?: string;
  } | null>(null);

  const mapContainerRef = useRef<HTMLDivElement>(null);

  // Coordinate ranges for projection
  const BENGALURU_BOUNDS = {
    latMin: 12.90,
    latMax: 13.02,
    lngMin: 77.52,
    lngMax: 77.73
  };

  const PUNE_BOUNDS = {
    latMin: 18.45,
    latMax: 18.58,
    lngMin: 73.78,
    lngMax: 73.94
  };

  // Popular neighborhoods for searching & zooming
  const NEIGHBORHOODS: Record<string, MapRegion[]> = {
    bengaluru: [
      { name: 'Marathahalli', lat: 12.9562, lng: 77.7011, description: 'Tech corridor & ORR flyover' },
      { name: 'Koramangala', lat: 12.9352, lng: 77.6244, description: 'Commercial startup hub' },
      { name: 'Indiranagar', lat: 12.9719, lng: 77.6412, description: 'Metro terminal zone' },
      { name: 'Whitefield', lat: 12.9698, lng: 77.7499, description: 'Outer IT park bounds' },
      { name: 'HSR Layout', lat: 12.9121, lng: 77.6445, description: 'Residential drainage basin' },
      { name: 'Bellandur', lat: 12.9304, lng: 77.6784, description: 'Lake catchment bottleneck' }
    ],
    pune: [
      { name: 'Kothrud', lat: 18.5074, lng: 73.8077, description: 'High-density residential sub-zone' },
      { name: 'Shivaji Nagar', lat: 18.5314, lng: 73.8446, description: 'Central municipal command center' },
      { name: 'Baner', lat: 18.5597, lng: 73.7799, description: 'Tech park expressway junction' },
      { name: 'Koregaon Park', lat: 18.5362, lng: 73.8940, description: 'North side riverbank zone' },
      { name: 'Aundh', lat: 18.5580, lng: 73.8075, description: 'Savitribai Phule University outer rim' },
      { name: 'Swargate', lat: 18.5018, lng: 73.8636, description: 'South transit hub bottleneck' }
    ]
  };

  // Get active bounds based on city
  const isBengaluru = selectedCity.toLowerCase() === 'bengaluru';
  
  const bounds = (() => {
    if (isBengaluru) {
      return BENGALURU_BOUNDS;
    } else if (selectedCity.toLowerCase() === 'pune') {
      return PUNE_BOUNDS;
    } else {
      let foundCity: any = null;
      for (const stateObj of INDIAN_LOCATIONS) {
        const c = stateObj.cities.find(cityItem => cityItem.name.toLowerCase() === selectedCity.toLowerCase());
        if (c) {
          foundCity = c;
          break;
        }
      }
      
      if (foundCity) {
        return {
          latMin: foundCity.lat - 0.05,
          latMax: foundCity.lat + 0.05,
          lngMin: foundCity.lng - 0.07,
          lngMax: foundCity.lng + 0.07
        };
      }
      return PUNE_BOUNDS; // default fallback
    }
  })();

  // Convert lat/lng to SVG percentage coordinates (0 - 100)
  const getXY = (lat: number, lng: number) => {
    const latMin = bounds.latMin;
    const latMax = bounds.latMax;
    const lngMin = bounds.lngMin;
    const lngMax = bounds.lngMax;

    // Projection calculation with padding to avoid borders
    const x = 12 + ((lng - lngMin) / (lngMax - lngMin)) * 76;
    const y = 88 - ((lat - latMin) / (latMax - latMin)) * 76;

    return { 
      x: Math.min(95, Math.max(5, x)), 
      y: Math.min(95, Math.max(5, y)) 
    };
  };

  // Convert map local pixels (0 - mapWidth) to lat/lng for HUD tracking
  const getLatLngFromPixels = (pctX: number, pctY: number) => {
    const latMin = bounds.latMin;
    const latMax = bounds.latMax;
    const lngMin = bounds.lngMin;
    const lngMax = bounds.lngMax;

    // Reverse projection
    const xRatio = (pctX - 12) / 76;
    const yRatio = (88 - pctY) / 76;

    const lat = latMin + yRatio * (latMax - latMin);
    const lng = lngMin + xRatio * (lngMax - lngMin);

    return {
      lat: Number(lat.toFixed(5)),
      lng: Number(lng.toFixed(5))
    };
  };

  // Mouse drag handling
  const handleMouseDown = (e: React.MouseEvent) => {
    // Only drag if left click
    if (e.button !== 0) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }

    // Capture hover coordinates
    if (mapContainerRef.current) {
      const rect = mapContainerRef.current.getBoundingClientRect();
      const relativeX = e.clientX - rect.left;
      const relativeY = e.clientY - rect.top;

      // Adjust for current zoom & pan
      const viewX = (relativeX - rect.width / 2 - pan.x) / zoom + rect.width / 2;
      const viewY = (relativeY - rect.height / 2 - pan.y) / zoom + rect.height / 2;

      // Convert to SVG scale percentage
      const pctX = (viewX / rect.width) * 100;
      const pctY = (viewY / rect.height) * 100;

      const { lat, lng } = getLatLngFromPixels(pctX, pctY);
      setHoverCoords({ lat, lng });
      setIsMouseOverMap(true);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    setIsMouseOverMap(false);
    setHoverCoords(null);
  };

  // Zoom handlers
  const zoomIn = () => setZoom(prev => Math.min(4, prev + 0.3));
  const zoomOut = () => setZoom(prev => Math.max(0.8, prev - 0.3));
  const resetMap = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setFocusedLocation(null);
  };

  // Search logic
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const query = searchQuery.trim().toLowerCase();

    // 1. Check if the query is a State Name in India
    const matchedState = INDIAN_LOCATIONS.find(s => s.state.toLowerCase() === query);
    if (matchedState && matchedState.cities.length > 0) {
      const firstCity = matchedState.cities[0];
      const { x, y } = getXY(firstCity.lat, firstCity.lng);
      setFocusedLocation({ x, y });
      setPan({ x: (50 - x) * 4, y: (50 - y) * 3 });
      setZoom(2.2);
      setSearchFeedback(`Located State: ${matchedState.state}. Primary hub: ${firstCity.name}`);
      setTimeout(() => setSearchFeedback(null), 6000);
      return;
    }

    // 2. Check if the query is a City Name in India
    let foundCityObj: any = null;
    let foundStateName = '';
    for (const stateObj of INDIAN_LOCATIONS) {
      const cObj = stateObj.cities.find(c => c.name.toLowerCase() === query || c.name.toLowerCase().includes(query));
      if (cObj) {
        foundCityObj = cObj;
        foundStateName = stateObj.state;
        break;
      }
    }

    if (foundCityObj) {
      const { x, y } = getXY(foundCityObj.lat, foundCityObj.lng);
      setFocusedLocation({ x, y });
      setPan({ x: (50 - x) * 4, y: (50 - y) * 3 });
      setZoom(2.2);
      setSearchFeedback(`Located City: ${foundCityObj.name} (${foundStateName})`);
      setTimeout(() => setSearchFeedback(null), 6000);
      return;
    }

    // 3. Fallback to local neighborhood search
    const list = isBengaluru ? NEIGHBORHOODS.bengaluru : NEIGHBORHOODS.pune;
    const match = list.find(n => 
      n.name.toLowerCase().includes(query)
    );

    if (match) {
      const { x, y } = getXY(match.lat, match.lng);
      setFocusedLocation({ x, y });
      setPan({ x: (50 - x) * 4, y: (50 - y) * 3 });
      setZoom(2.5);
      setSearchFeedback(`Focused on ${match.name}: ${match.description}`);
      setTimeout(() => setSearchFeedback(null), 6000);
    } else {
      setSearchFeedback(`"${searchQuery}" not found. Try searching States (e.g. Maharashtra) or Cities (e.g. Mumbai, Pune, Bengaluru).`);
      setTimeout(() => setSearchFeedback(null), 5000);
    }
  };

  // Fit current city issues on tab swap
  useEffect(() => {
    resetMap();
  }, [selectedCity]);

  // Filter issues & hotspots by city
  const cityIssues = issues.filter(issue => 
    issue.location.city.toLowerCase() === selectedCity.toLowerCase()
  );

  const cityHotspots = hotspots.filter(spot => 
    spot.city.toLowerCase() === selectedCity.toLowerCase()
  );

  return (
    <div className="space-y-4">
      {/* Map Control Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-zinc-950/80 border border-zinc-800/80 p-3.5 rounded-xl">
        <form onSubmit={handleSearch} className="relative flex-1 max-w-md">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search any Indian State (e.g. Maharashtra) or City (e.g. Mumbai, Pune, Bengaluru)..."
            className="w-full bg-zinc-900 border border-zinc-800 text-zinc-200 placeholder-zinc-500 rounded-lg pl-9 pr-20 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
          <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-zinc-500" />
          <button 
            type="submit"
            className="absolute right-1.5 top-1.5 px-2 py-0.5 rounded bg-zinc-800 text-[10px] font-bold text-zinc-300 hover:text-white border border-zinc-700 transition-colors"
          >
            Locate
          </button>
        </form>

        <div className="flex items-center gap-2">
          {/* Layer toggles */}
          <div className="flex bg-zinc-900 border border-zinc-800 p-0.5 rounded-lg text-[10px] font-bold text-zinc-400">
            <button
              onClick={() => setShowIssues(!showIssues)}
              className={`px-2.5 py-1 rounded transition-colors flex items-center gap-1 ${showIssues ? 'bg-zinc-800 text-emerald-400' : 'hover:text-zinc-200'}`}
              title="Toggle Civic Ticket Pins"
            >
              <MapPin className="w-3 h-3" />
              <span>Tickets</span>
            </button>
            <button
              onClick={() => setShowHeatmap(!showHeatmap)}
              className={`px-2.5 py-1 rounded transition-colors flex items-center gap-1 ${showHeatmap ? 'bg-zinc-800 text-rose-400' : 'hover:text-zinc-200'}`}
              title="Toggle Risk Heatmap Clusters"
            >
              <Layers className="w-3 h-3" />
              <span>Heatmap</span>
            </button>
            <button
              onClick={() => setShowDrainage(!showDrainage)}
              className={`px-2.5 py-1 rounded transition-colors flex items-center gap-1 ${showDrainage ? 'bg-zinc-800 text-sky-400' : 'hover:text-zinc-200'}`}
              title="Toggle Drainage Leak Waterflow bottlenecks"
            >
              <Droplets className="w-3 h-3" />
              <span>Drainage</span>
            </button>
            <button
              onClick={() => setShowAIScanner(!showAIScanner)}
              className={`px-2.5 py-1 rounded transition-colors flex items-center gap-1 ${showAIScanner ? 'bg-zinc-800 text-emerald-400' : 'hover:text-zinc-200'}`}
              title="Toggle Rotating AI Agent Radar Scan"
            >
              <Radio className="w-3 h-3 animate-pulse" />
              <span>AI Radar</span>
            </button>
          </div>

          {/* Zoom Actions */}
          <div className="flex bg-zinc-900 border border-zinc-800 rounded-lg p-0.5">
            <button 
              onClick={zoomIn} 
              className="p-1 text-zinc-400 hover:text-white rounded hover:bg-zinc-800 transition-colors"
              title="Zoom In"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
            <button 
              onClick={zoomOut} 
              className="p-1 text-zinc-400 hover:text-white rounded hover:bg-zinc-800 transition-colors"
              title="Zoom Out"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <button 
              onClick={resetMap} 
              className="p-1 text-zinc-400 hover:text-white rounded hover:bg-zinc-800 transition-colors"
              title="Reset Zoom & Pan"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Map Feedback Prompt */}
      {searchFeedback && (
        <div className="bg-emerald-950/20 border border-emerald-500/20 text-emerald-400 text-[11px] font-semibold px-3 py-1.5 rounded-lg animate-fade-in flex items-center gap-1.5">
          <Activity className="w-3.5 h-3.5 animate-pulse" />
          <span>{searchFeedback}</span>
        </div>
      )}

      {/* Main Map Viewer Stage */}
      <div className="relative w-full h-[400px] bg-zinc-950 border border-zinc-800/80 rounded-2xl overflow-hidden shadow-inner select-none">
        
        {/* Background Grid Lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:28px_28px] opacity-25" />

        {/* Dynamic Map Area */}
        <div 
          ref={mapContainerRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          className={`absolute inset-0 transition-transform duration-100 ease-out origin-center ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`
          }}
        >
          {/* Vector Map SVG Canvas */}
          <svg 
            viewBox="0 0 100 100" 
            className="w-full h-full"
            style={{ width: '100%', height: '100%' }}
          >
            {/* -------------------- BENGALURU MAP GRAPHICS -------------------- */}
            {isBengaluru && (
              <g id="bengaluru-roads-and-water">
                {/* Bellandur Lake (Bottom Right) */}
                <path 
                  d="M 68 70 Q 75 62 82 72 T 95 80 Q 90 92 78 85 Z" 
                  fill="#0369a1" 
                  fillOpacity="0.25" 
                  stroke="#0284c7" 
                  strokeWidth="0.4"
                  className="animate-pulse"
                />
                
                {/* Ulsoor Lake (Center North) */}
                <ellipse 
                  cx="52" 
                  cy="32" 
                  rx="6" 
                  ry="4" 
                  fill="#0369a1" 
                  fillOpacity="0.2" 
                  stroke="#0284c7" 
                  strokeWidth="0.3" 
                />

                {/* Cubbon Park Green Lung (Center-West) */}
                <path 
                  d="M 28 35 L 38 32 L 35 48 L 26 45 Z" 
                  fill="#064e3b" 
                  fillOpacity="0.3" 
                  stroke="#059669" 
                  strokeWidth="0.25" 
                />

                {/* Outer Ring Road Ring (Large Loop) */}
                <path 
                  d="M 15 15 C 40 5, 80 5, 88 35 C 95 60, 85 85, 75 90 C 45 95, 10 75, 15 45 Z" 
                  fill="none" 
                  stroke="#3f3f46" 
                  strokeWidth="0.8" 
                  strokeDasharray="2, 2" 
                />
                <text x="82" y="24" fill="#52525b" fontSize="2" fontWeight="bold" className="font-mono">Outer Ring Road</text>

                {/* Old Airport Road (Horizontal Central Line) */}
                <path 
                  d="M 5 45 L 95 55" 
                  fill="none" 
                  stroke="#27272a" 
                  strokeWidth="0.5" 
                />
                <text x="12" y="44" fill="#3f3f46" fontSize="1.8" className="font-mono">Old Airport Rd</text>

                {/* MG Road / Metro line */}
                <path 
                  d="M 10 35 L 75 35" 
                  fill="none" 
                  stroke="#10b981" 
                  strokeWidth="0.4" 
                  strokeDasharray="1, 1" 
                  strokeOpacity="0.7"
                />
                <text x="18" y="33" fill="#10b981" fontSize="1.6" fontWeight="bold" className="font-mono">Namma Metro (Purple Line)</text>

                {/* Neighborhood Static Landmarks / Text labels */}
                <g id="blr-labels" fill="#71717a" fontSize="2.5" fontWeight="extrabold" className="pointer-events-none opacity-40">
                  <text x="46" y="28">MG Road</text>
                  <text x="60" y="45">Indiranagar</text>
                  <text x="75" y="58">Marathahalli</text>
                  <text x="44" y="65">Koramangala</text>
                  <text x="46" y="80">HSR Layout</text>
                  <text x="76" y="78">Bellandur</text>
                  <text x="80" y="42">Whitefield</text>
                </g>
              </g>
            )}

            {/* -------------------- PUNE MAP GRAPHICS -------------------- */}
            {!isBengaluru && (
              <g id="pune-roads-and-water">
                {/* Mula Mutha River crossing diagonally */}
                <path 
                  d="M 5 25 Q 35 32 50 48 T 95 42" 
                  fill="none" 
                  stroke="#0284c7" 
                  strokeWidth="2.5" 
                  strokeOpacity="0.25"
                  strokeLinecap="round" 
                />
                <path 
                  d="M 5 25 Q 35 32 50 48 T 95 42" 
                  fill="none" 
                  stroke="#0ea5e9" 
                  strokeWidth="0.5" 
                  strokeOpacity="0.6"
                  strokeDasharray="4, 2"
                />
                <text x="72" y="38" fill="#38bdf8" fontSize="2" fontWeight="bold" className="font-mono animate-pulse">Mula Mutha River</text>

                {/* University Green area (Top-Center) */}
                <circle 
                  cx="40" 
                  cy="20" 
                  r="6" 
                  fill="#064e3b" 
                  fillOpacity="0.25" 
                  stroke="#059669" 
                  strokeWidth="0.3" 
                />

                {/* SB Road / Karve Road Network */}
                <path d="M 38 10 L 38 52 L 20 85" fill="none" stroke="#27272a" strokeWidth="0.6" />
                <path d="M 10 65 L 90 75" fill="none" stroke="#27272a" strokeWidth="0.4" />
                <text x="40" y="48" fill="#3f3f46" fontSize="1.8" className="font-mono">Senapati Bapat Rd</text>
                <text x="14" y="78" fill="#3f3f46" fontSize="1.8" className="font-mono">Karve Rd</text>

                {/* NH-48 Bypass High-tech corridor */}
                <path 
                  d="M 12 10 Q 15 45 10 90" 
                  fill="none" 
                  stroke="#3f3f46" 
                  strokeWidth="0.8" 
                  strokeDasharray="2, 2" 
                />
                <text x="6" y="28" fill="#52525b" fontSize="2" transform="rotate(82 6 28)" className="font-mono">Mumbai-Bengaluru Hwy</text>

                {/* Neighborhood Static Labels */}
                <g id="pn-labels" fill="#71717a" fontSize="2.5" fontWeight="extrabold" className="pointer-events-none opacity-40">
                  <text x="20" y="60">Kothrud</text>
                  <text x="44" y="52">Shivaji Nagar</text>
                  <text x="18" y="35">Baner</text>
                  <text x="70" y="52">Koregaon Park</text>
                  <text x="25" y="26">Aundh</text>
                  <text x="56" y="82">Swargate</text>
                </g>
              </g>
            )}

            {/* ------------------- DRAINAGE PIPELINE BOTTLENECKS LAYER ------------------- */}
            {showDrainage && (
              <g id="drainage-overlay" opacity="0.85">
                {isBengaluru ? (
                  <>
                    {/* Koramangala - Bellandur primary valley canal */}
                    <path 
                      d="M 45 66 Q 60 74 74 76" 
                      fill="none" 
                      stroke="#0ea5e9" 
                      strokeWidth="0.6" 
                      strokeDasharray="0.8, 0.8" 
                      className="animate-pulse"
                    />
                    {/* Marathahalli drainage bottlenecks */}
                    <circle cx="75" cy="58" r="1.5" fill="#f43f5e" fillOpacity="0.4" stroke="#e11d48" strokeWidth="0.2" />
                    <text x="78" y="59" fill="#f43f5e" fontSize="1.5" fontWeight="bold" className="font-mono">Sewer Backflow Risk</text>
                  </>
                ) : (
                  <>
                    {/* Kothrud sector 4 public stream convergence */}
                    <path 
                      d="M 22 62 L 34 50 L 50 48" 
                      fill="none" 
                      stroke="#0ea5e9" 
                      strokeWidth="0.6" 
                      strokeDasharray="0.8, 0.8" 
                    />
                    <circle cx="21" cy="61" r="1.5" fill="#f43f5e" fillOpacity="0.4" stroke="#e11d48" strokeWidth="0.2" />
                    <text x="24" y="62" fill="#f43f5e" fontSize="1.5" fontWeight="bold" className="font-mono">Drainage Choke Zone</text>
                  </>
                )}
              </g>
            )}

            {/* ------------------- RISK HEATMAP RADIAL GRADIENTS LAYER ------------------- */}
            {showHeatmap && (
              <g id="heatmap-circles" opacity="0.45">
                {cityHotspots.map((spot) => {
                  const { x, y } = getXY(spot.lat, spot.lng);
                  // Scale radius by risk level
                  const radius = spot.riskLevel === 'extreme' ? 14 : spot.riskLevel === 'high' ? 10 : 6;
                  const color = spot.riskLevel === 'extreme' ? '#f43f5e' : '#f59e0b';

                  return (
                    <circle
                      key={`heat-${spot.id}`}
                      cx={x}
                      cy={y}
                      r={radius}
                      fill={`url(#grad-${spot.id})`}
                    />
                  );
                })}

                {/* Define Radial Gradients */}
                <defs>
                  {cityHotspots.map((spot) => {
                    const color = spot.riskLevel === 'extreme' ? '#ef4444' : '#f59e0b';
                    return (
                      <radialGradient key={`grad-${spot.id}`} id={`grad-${spot.id}`}>
                        <stop offset="0%" stopColor={color} stopOpacity="1" />
                        <stop offset="40%" stopColor={color} stopOpacity="0.4" />
                        <stop offset="100%" stopColor={color} stopOpacity="0" />
                      </radialGradient>
                    );
                  })}
                </defs>
              </g>
            )}

            {/* ------------------- AI RADAR SWEEP SCANNER LAYER ------------------- */}
            {showAIScanner && (
              <g id="ai-radar-scanner" className="pointer-events-none">
                {/* Rotating scanner circle overlay centered in middle */}
                <circle cx="50" cy="50" r="40" fill="none" stroke="#10b981" strokeWidth="0.1" strokeOpacity="0.2" />
                <circle cx="50" cy="50" r="25" fill="none" stroke="#10b981" strokeWidth="0.15" strokeOpacity="0.15" />
                <circle cx="50" cy="50" r="10" fill="none" stroke="#10b981" strokeWidth="0.2" strokeOpacity="0.1" />
                
                {/* Radar sweeping rotatory visual effect */}
                <line 
                  x1="50" y1="50" 
                  x2="90" y2="50" 
                  stroke="#10b981" 
                  strokeWidth="0.4" 
                  strokeOpacity="0.4" 
                  className="origin-[50px_50px] animate-[spin_8s_linear_infinite]" 
                />
              </g>
            )}

            {/* ------------------- LOCATION SEARCH HIGHLIGHT TARGET ------------------- */}
            {focusedLocation && (
              <g id="target-ripple">
                <circle 
                  cx={focusedLocation.x} 
                  cy={focusedLocation.y} 
                  r="5" 
                  fill="none" 
                  stroke="#10b981" 
                  strokeWidth="0.3" 
                  className="animate-ping"
                />
                <circle 
                  cx={focusedLocation.x} 
                  cy={focusedLocation.y} 
                  r="1.5" 
                  fill="#10b981" 
                />
              </g>
            )}
          </svg>

          {/* ------------------- INTERACTIVE TICKET PINS LAYER ------------------- */}
          {showIssues && cityIssues.map((issue) => {
            const { x, y } = getXY(issue.location.lat, issue.location.lng);
            const severityColor = 
              issue.severity === 'critical' ? 'bg-rose-600 border-rose-300' :
              issue.severity === 'high' ? 'bg-orange-500 border-orange-300' :
              issue.severity === 'medium' ? 'bg-amber-500 border-amber-300' : 'bg-blue-500 border-blue-300';

            const statusColors = 
              issue.status === 'resolved' ? 'border-sky-400 bg-sky-500/20' : 'border-zinc-900 bg-zinc-950/40';

            return (
              <button
                key={`pin-${issue.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (onSelectIssue) onSelectIssue(issue);
                }}
                onMouseEnter={() => setHoveredItem({
                  type: 'issue',
                  title: issue.title,
                  details: `Status: ${issue.status.toUpperCase()} | Severity: ${issue.severity.toUpperCase()}`,
                  severity: issue.severity
                })}
                onMouseLeave={() => setHoveredItem(null)}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none z-10"
                style={{
                  left: `${x}%`,
                  top: `${y}%`
                }}
              >
                {issue.severity === 'critical' && (
                  <span className="absolute inline-flex h-8 w-8 rounded-full bg-rose-500/30 opacity-70 animate-ping -left-1 -top-1" />
                )}
                
                {/* Visual marker */}
                <div className={`relative flex items-center justify-center h-5 w-5 rounded-full border-1.5 shadow-md transition-transform duration-200 group-hover:scale-125 hover:z-20 ${severityColor} ${statusColors}`}>
                  {issue.status === 'resolved' ? (
                    <span className="text-[9px] font-bold text-sky-300">✓</span>
                  ) : (
                    <span className="text-[8px] font-mono font-bold text-white">
                      {issue.severity === 'critical' ? '!' : issue.upvotes}
                    </span>
                  )}
                </div>

                {/* Floating Micro-tooltip */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-zinc-950 text-white text-[9px] px-2 py-1 rounded-md border border-zinc-800 shadow-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-30">
                  <div className="font-extrabold flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${issue.severity === 'critical' ? 'bg-rose-500' : 'bg-emerald-400'}`} />
                    {issue.title.length > 25 ? `${issue.title.substring(0, 25)}...` : issue.title}
                  </div>
                  <div className="text-zinc-400 mt-0.5">Click for AI multi-agent timelines</div>
                </div>
              </button>
            );
          })}

          {/* ------------------- INTERACTIVE HOTSPOT BINDING ------------------- */}
          {showHeatmap && cityHotspots.map((spot) => {
            const { x, y } = getXY(spot.lat, spot.lng);
            return (
              <button
                key={`hotspot-btn-${spot.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (onSelectHotspot) onSelectHotspot(spot);
                }}
                onMouseEnter={() => setHoveredItem({
                  type: 'hotspot',
                  title: `${CATEGORY_DETAILS[spot.category]?.label || spot.category} Risk Cluster`,
                  details: `${spot.issueCount} Active Tickets | Verified recurring risk factor`,
                  severity: spot.riskLevel
                })}
                onMouseLeave={() => setHoveredItem(null)}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none z-10"
                style={{
                  left: `${x}%`,
                  top: `${y}%`
                }}
              >
                {/* Translucent center sensor ring */}
                <div className={`w-3 h-3 rounded-full border-1.5 ${spot.riskLevel === 'extreme' ? 'border-rose-500 bg-rose-600/30' : 'border-amber-400 bg-amber-500/20'} animate-pulse`} />
              </button>
            );
          })}

        </div>

        {/* HUD Top Left Display: Search / Zoom HUD */}
        <div className="absolute top-3 left-3 bg-zinc-950/90 border border-zinc-800/80 px-2.5 py-1.5 rounded-lg font-mono text-[9px] text-zinc-400 pointer-events-none space-y-0.5 z-10">
          <div className="font-bold text-emerald-400 flex items-center gap-1">
            <Compass className="w-3 h-3 animate-spin" />
            <span>GEO-RADAR SCANNER ACTIVE</span>
          </div>
          <div>FOCUS CITY: <strong className="text-zinc-200">{selectedCity.toUpperCase()}</strong></div>
          <div>SCALE: <strong className="text-zinc-200">1 UNIT = 200 METERS</strong></div>
          <div>ZOOM RATIO: <strong className="text-zinc-200">{Math.round(zoom * 100)}%</strong></div>
        </div>

        {/* HUD Top Right Hover Item Panel */}
        {hoveredItem && (
          <div className="absolute top-3 right-3 bg-zinc-900/95 border border-zinc-800/90 px-3 py-2 rounded-xl text-xs max-w-xs pointer-events-none z-10 shadow-xl animate-fade-in leading-tight space-y-1">
            <span className="text-[10px] uppercase font-bold text-emerald-400 block tracking-wider font-mono">
              Hover Telemetry Lock
            </span>
            <div className="font-extrabold text-zinc-100">{hoveredItem.title}</div>
            <div className="text-[10px] text-zinc-400 font-medium">{hoveredItem.details}</div>
            {hoveredItem.severity && (
              <span className={`inline-block text-[9px] font-mono font-bold px-1.5 py-0.5 rounded uppercase ${
                hoveredItem.severity === 'critical' || hoveredItem.severity === 'extreme' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
              }`}>
                RISK: {hoveredItem.severity}
              </span>
            )}
          </div>
        )}

        {/* HUD Bottom Left: Real-time Mouse Coordinate Tracking */}
        <div className="absolute bottom-3 left-3 bg-zinc-950/95 border border-zinc-800/90 px-3 py-2 rounded-xl text-[10px] font-mono text-zinc-400 z-10 leading-relaxed shadow-lg">
          <span className="block font-bold text-emerald-400 text-[9px] mb-0.5">POINTER COORDINATES</span>
          {isMouseOverMap && hoverCoords ? (
            <div className="space-y-0.5">
              <div className="flex justify-between gap-4">
                <span>LATITUDE:</span>
                <span className="text-zinc-100 font-bold">{hoverCoords.lat}° N</span>
              </div>
              <div className="flex justify-between gap-4">
                <span>LONGITUDE:</span>
                <span className="text-zinc-100 font-bold">{hoverCoords.lng}° E</span>
              </div>
              <div className="text-[9px] text-zinc-500 flex items-center gap-1 mt-1">
                <span className="inline-block w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                SATELLITE SYNC OK
              </div>
            </div>
          ) : (
            <div className="text-zinc-500 italic">
              Hover cursor over map<br />to lock coordinate sweep
            </div>
          )}
        </div>

        {/* HUD Bottom Right Logo & Instructions */}
        <div className="absolute bottom-3 right-3 bg-zinc-950/90 border border-zinc-800/80 px-2.5 py-2 rounded-lg text-[9px] text-zinc-500 pointer-events-none font-mono text-right z-10 space-y-0.5">
          <span className="block font-bold text-zinc-400 uppercase">Interactive HUD v2.4</span>
          <span className="block">DRAG TO PAN • SCROLL TO ZOOM</span>
          <span className="block">CLICK PIN TO LOAD AI MULTI-AGENTS</span>
        </div>

      </div>
    </div>
  );
}
