import React, { useState, useRef } from 'react';
import { IssueCategory, LocationData, Language } from '../types';
import { CATEGORY_DETAILS, TRANSLATIONS, INDIAN_LOCATIONS } from '../utils';
import { Camera, MapPin, Loader, Terminal, ArrowRight, ShieldCheck, CheckCircle } from 'lucide-react';

interface IssueReportingFlowProps {
  currentLang: Language;
  userId: string;
  userName: string;
  onClose: () => void;
  onSubmit: (data: {
    title: string;
    description: string;
    category: IssueCategory;
    location: LocationData;
    image: string;
  }) => Promise<void>;
}

export default function IssueReportingFlow({
  currentLang,
  userId,
  userName,
  onClose,
  onSubmit
}: IssueReportingFlowProps) {
  const [step, setStep] = useState<number>(1);
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [category, setCategory] = useState<IssueCategory>('potholes');
  const [image, setImage] = useState<string>('');
  const [isCapturing, setIsCapturing] = useState<boolean>(false);

  // Location Fields
  const [address, setAddress] = useState<string>('');
  const [landmark, setLandmark] = useState<string>('');
  const [selectedState, setSelectedState] = useState<string>('Karnataka');
  const [city, setCity] = useState<string>('Bengaluru');
  const [region, setRegion] = useState<'urban' | 'semi-urban' | 'rural'>('urban');
  const [lat, setLat] = useState<number>(12.9716);
  const [lng, setLng] = useState<number>(77.5946);

  // Pipeline processing animation states
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [activeAgentIndex, setActiveAgentIndex] = useState<number>(0);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const t = (key: string) => TRANSLATIONS[key]?.[currentLang] || TRANSLATIONS[key]?.['en'] || key;

  // Handle image select / upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Simulated GPS lock
  const handleGPSFetch = () => {
    setIsCapturing(true);
    setTimeout(() => {
      let mockLat = 12.9716;
      let mockLng = 77.5946;

      const foundState = INDIAN_LOCATIONS.find(s => s.state.toLowerCase() === selectedState.toLowerCase());
      const foundCity = foundState?.cities.find(c => c.name.toLowerCase() === city.toLowerCase());

      if (foundCity) {
        const offsetLat = (Math.random() - 0.5) * 0.008;
        const offsetLng = (Math.random() - 0.5) * 0.008;
        mockLat = foundCity.lat + offsetLat;
        mockLng = foundCity.lng + offsetLng;
      }

      const mockAddress = `${landmark || 'Main Road Junction'}, Sector 4, ${city}, ${selectedState}`;

      setLat(Number(mockLat.toFixed(4)));
      setLng(Number(mockLng.toFixed(4)));
      setAddress(mockAddress);
      setIsCapturing(false);
    }, 1200);
  };

  // Multi-agent execution simulator with live console outputs
  const runAgentPipeline = async () => {
    if (!title || !description || !address) return;

    setIsSubmitting(true);
    setConsoleLogs([]);
    
    const agents = [
      { name: 'System Gatekeeper', log: 'Initializing secure connection parameters. Language preference: ' + currentLang.toUpperCase() },
      { name: 'Agent 1: Issue Detection Agent', log: 'Analyzing image contrast and syntax text. Identifying visual category matches...' },
      { name: 'Agent 1: Issue Detection Agent', log: 'Match Verified: Category=' + category + '. Severity level mapped safely.' },
      { name: 'Agent 2: Geo Intelligence Agent', log: 'Cross referencing GPS bounds: LAT=' + lat + ', LNG=' + lng + ' within municipal limits.' },
      { name: 'Agent 2: Geo Intelligence Agent', log: 'Duplicate scan complete. No overlap matching this ticket with active records.' },
      { name: 'Agent 3: Community Validation Agent', log: 'Spam filters clean. Semantic check verifies user authenticity.' },
      { name: 'Agent 4: Impact Assessment Agent', log: 'Regional density check: ' + region.toUpperCase() + ' commuter index estimated.' },
      { name: 'Agent 5: Resolution Planning Agent', log: 'Structuring action plans and local resource specifications.' },
      { name: 'Agent 6: Government Routing Agent', log: 'Resolving legal municipal jurisdiction. Formulating escalation report.' },
      { name: 'Agent 7: Citizen Engagement Agent', log: 'Generating translation outputs & calculating reputation points allocation.' }
    ];

    // Stagger print each log line to simulate live multi-agent computations
    for (let i = 0; i < agents.length; i++) {
      setActiveAgentIndex(i);
      setConsoleLogs(prev => [...prev, `[${agents[i].name}]: ${agents[i].log}`]);
      await new Promise(resolve => setTimeout(resolve, 800));
    }

    // Call submit handler
    try {
      await onSubmit({
        title,
        description,
        category,
        location: { lat, lng, address, landmark, city, region },
        image
      });
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden transform transition-all animate-scale-in">
        
        {/* Header */}
        <div className="bg-indigo-900 text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h3 className="font-sans font-extrabold text-lg leading-none">
              Report Local Issue Wizard
            </h3>
            <span className="text-[10px] text-indigo-300 font-mono font-bold mt-1 uppercase block">
              Step {step} of 3 &bull; AI Agentic Pipeline
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-indigo-200 hover:text-white font-bold text-sm bg-indigo-950/40 p-2 rounded-lg"
          >
            ✕
          </button>
        </div>

        {/* Wizard Progress Bar */}
        <div className="w-full bg-indigo-100 dark:bg-slate-800 h-1.5 flex">
          <div className={`h-full bg-indigo-600 transition-all duration-300 ${
            step === 1 ? 'w-1/3' : step === 2 ? 'w-2/3' : 'w-full'
          }`} />
        </div>

        {/* Step 1: Details & Media upload */}
        {step === 1 && (
          <div className="p-6 space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Category Mappings</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {Object.keys(CATEGORY_DETAILS).map(catKey => {
                  const cat = catKey as IssueCategory;
                  const details = CATEGORY_DETAILS[cat];
                  const isSelected = category === cat;

                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`px-3 py-2.5 rounded-xl border text-xs font-bold text-left transition-all ${
                        isSelected
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-slate-50 border-slate-200 dark:border-slate-800 dark:bg-slate-950 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span className="block truncate">{details.labelInLang[currentLang] || details.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Issue Title (Short & Clear)</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Potholes right after Marathahalli flyover descent"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-950 dark:text-white text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Comprehensive Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                placeholder="Describe what happened, depth, hazard level, and risk to local citizens or daily commuters."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-950 dark:text-white text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            {/* Media Upload */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Attach Reference Photo</label>
              <div className="flex gap-4 items-center">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full h-32 border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-indigo-500 rounded-xl flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950/40 transition-colors cursor-pointer"
                >
                  {image ? (
                    <img
                      src={image}
                      alt="Uploaded"
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : (
                    <>
                      <Camera className="w-8 h-8 text-slate-400 mb-1.5" />
                      <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Select/Drag Photo</span>
                      <span className="text-[10px] text-slate-400 font-medium">JPEG, PNG up to 10MB</span>
                    </>
                  )}
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
            </div>

            {/* Action footer */}
            <div className="border-t border-slate-100 dark:border-slate-800/80 pt-4 flex justify-end">
              <button
                type="button"
                disabled={!title || !description}
                onClick={() => setStep(2)}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center space-x-1.5 shadow-md disabled:opacity-50 cursor-pointer"
              >
                <span>Continue & Location Lock</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Location lock */}
        {step === 2 && (
          <div className="p-6 space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">State / Territory</label>
                <select
                  value={selectedState}
                  onChange={(e) => {
                    const newState = e.target.value;
                    setSelectedState(newState);
                    // Automatically update city to the first city of that state
                    const stateObj = INDIAN_LOCATIONS.find(s => s.state === newState);
                    if (stateObj && stateObj.cities.length > 0) {
                      const firstCity = stateObj.cities[0];
                      setCity(firstCity.name);
                      setLat(firstCity.lat);
                      setLng(firstCity.lng);
                    }
                  }}
                  className="w-full px-3 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-950 dark:text-white text-xs font-semibold rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  {INDIAN_LOCATIONS.map(loc => (
                    <option key={loc.state} value={loc.state}>{loc.state}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">City Jurisdiction</label>
                <select
                  value={city}
                  onChange={(e) => {
                    const newCity = e.target.value;
                    setCity(newCity);
                    const stateObj = INDIAN_LOCATIONS.find(s => s.state === selectedState);
                    const cityObj = stateObj?.cities.find(c => c.name === newCity);
                    if (cityObj) {
                      setLat(cityObj.lat);
                      setLng(cityObj.lng);
                    }
                  }}
                  className="w-full px-3 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-950 dark:text-white text-xs font-semibold rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  {INDIAN_LOCATIONS.find(s => s.state === selectedState)?.cities.map(c => (
                    <option key={c.name} value={c.name}>{c.name}</option>
                  )) || <option value={city}>{city}</option>}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Region Setting</label>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value as any)}
                  className="w-full px-3 py-2.5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-950 dark:text-white text-xs font-semibold rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  <option value="urban">Urban (City limits)</option>
                  <option value="semi-urban">Semi-Urban (Town/Gram limits)</option>
                  <option value="rural">Rural (Panchayat bounds)</option>
                </select>
              </div>
            </div>

            {/* GPS Lock Simulation widget */}
            <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-slate-800 dark:text-white flex items-center space-x-1.5">
                  <MapPin className="w-4 h-4 text-indigo-500" />
                  <span>GPS Satellite Coordinate Lock</span>
                </span>
                <button
                  type="button"
                  onClick={handleGPSFetch}
                  className="px-3.5 py-1.5 bg-indigo-600 text-white font-bold rounded-lg text-xs hover:bg-indigo-500 flex items-center space-x-1 cursor-pointer"
                >
                  {isCapturing ? <Loader className="w-3.5 h-3.5 animate-spin" /> : null}
                  <span>Fetch GPS Coordinates</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
                <div>
                  <span className="block font-semibold">LATITUDE</span>
                  <input
                    type="number"
                    value={lat}
                    disabled
                    className="w-full bg-slate-100 dark:bg-slate-900 border-none p-2 rounded-lg font-mono text-xs dark:text-slate-300"
                  />
                </div>
                <div>
                  <span className="block font-semibold">LONGITUDE</span>
                  <input
                    type="number"
                    value={lng}
                    disabled
                    className="w-full bg-slate-100 dark:bg-slate-900 border-none p-2 rounded-lg font-mono text-xs dark:text-slate-300"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Verified Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Fetching or enter address details"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-950 dark:text-white text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Local Landmark / Cross Road (Optional)</label>
              <input
                type="text"
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                placeholder="e.g., Near Kalamandir Showroom boundary wall"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-950 dark:text-white text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            {/* Navigation buttons */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold cursor-pointer"
              >
                Back
              </button>

              <button
                type="button"
                disabled={!address}
                onClick={() => {
                  setStep(3);
                  runAgentPipeline();
                }}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center space-x-1.5 shadow-md cursor-pointer"
              >
                <span>Trigger Agent Audit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Multi-Agent Command Console Processing */}
        {step === 3 && (
          <div className="p-6 space-y-5 bg-slate-950 text-slate-200">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-mono font-bold text-indigo-400 flex items-center space-x-1.5 animate-pulse">
                <Terminal className="w-4 h-4 text-indigo-400" />
                <span>AI Multi-Agent Coordination Panel</span>
              </span>
              <span className="text-[10px] text-slate-500 font-mono font-bold">STATUS: RUNNING PIPELINE</span>
            </div>

            {/* Scrollable logs list */}
            <div className="h-64 overflow-y-auto bg-slate-900 border border-slate-800 rounded-xl p-4 font-mono text-[10px] space-y-2.5 leading-relaxed shadow-inner">
              {consoleLogs.map((log, index) => {
                const isCurrent = index === activeAgentIndex;
                return (
                  <div key={index} className={`${isCurrent ? 'text-indigo-400 font-bold' : 'text-slate-400 font-normal'}`}>
                    <span>&gt; {log}</span>
                  </div>
                );
              })}
              {isSubmitting && (
                <div className="flex items-center space-x-1.5 text-indigo-400 font-bold text-[10px] pt-1">
                  <Loader className="w-3.5 h-3.5 animate-spin" />
                  <span>Computing neural routing models...</span>
                </div>
              )}
            </div>

            <div className="flex items-center space-x-2.5 text-xs text-slate-400 font-medium">
              <ShieldCheck className="w-5 h-5 text-indigo-400" />
              <span>Coordinating 8 physical civic intelligence agents. Points reward (+150 pts) ready.</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
