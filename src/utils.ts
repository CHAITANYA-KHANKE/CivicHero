import { Language, IssueCategory, IssueSeverity, IssueStatus } from './types';

export interface CityCoordinates {
  name: string;
  lat: number;
  lng: number;
}

export interface StateData {
  state: string;
  cities: CityCoordinates[];
}

export const INDIAN_LOCATIONS: StateData[] = [
  {
    state: "Maharashtra",
    cities: [
      { name: "Mumbai", lat: 19.0760, lng: 72.8777 },
      { name: "Pune", lat: 18.5204, lng: 73.8567 },
      { name: "Nagpur", lat: 21.1458, lng: 79.0882 },
      { name: "Nashik", lat: 19.9975, lng: 73.7898 },
      { name: "Thane", lat: 19.2183, lng: 72.9781 },
      { name: "Aurangabad", lat: 19.8762, lng: 75.3433 },
      { name: "Solapur", lat: 17.6599, lng: 75.9064 },
      { name: "Navi Mumbai", lat: 19.0330, lng: 73.0297 },
      { name: "Amravati", lat: 20.9320, lng: 77.7523 },
      { name: "Kolhapur", lat: 16.7050, lng: 74.2433 }
    ]
  },
  {
    state: "Karnataka",
    cities: [
      { name: "Bengaluru", lat: 12.9716, lng: 77.5946 },
      { name: "Mysuru", lat: 12.2958, lng: 76.6394 },
      { name: "Hubli-Dharwad", lat: 15.3647, lng: 75.1240 },
      { name: "Mangaluru", lat: 12.9141, lng: 74.8560 },
      { name: "Belagavi", lat: 15.8497, lng: 74.4977 },
      { name: "Davanagere", lat: 14.4644, lng: 75.9218 },
      { name: "Ballari", lat: 15.1394, lng: 76.9214 },
      { name: "Kalaburagi", lat: 17.3297, lng: 76.8343 }
    ]
  },
  {
    state: "Delhi",
    cities: [
      { name: "New Delhi", lat: 28.6139, lng: 77.2090 },
      { name: "Dwarka", lat: 28.5823, lng: 77.0500 },
      { name: "Saket", lat: 28.5244, lng: 77.2066 },
      { name: "Rohini", lat: 28.7041, lng: 77.1025 },
      { name: "Noida Sector 62", lat: 28.6219, lng: 77.3639 }
    ]
  },
  {
    state: "Uttar Pradesh",
    cities: [
      { name: "Lucknow", lat: 26.8467, lng: 80.9462 },
      { name: "Kanpur", lat: 26.4499, lng: 80.3319 },
      { name: "Ghaziabad", lat: 28.6692, lng: 77.4538 },
      { name: "Agra", lat: 27.1767, lng: 78.0081 },
      { name: "Varanasi", lat: 25.3176, lng: 82.9739 },
      { name: "Meerut", lat: 28.9845, lng: 77.7064 },
      { name: "Prayagraj", lat: 25.4358, lng: 81.8463 },
      { name: "Bareilly", lat: 28.3670, lng: 79.4304 },
      { name: "Aligarh", lat: 27.8974, lng: 78.0880 },
      { name: "Noida", lat: 28.5355, lng: 77.3910 }
    ]
  },
  {
    state: "Tamil Nadu",
    cities: [
      { name: "Chennai", lat: 13.0827, lng: 80.2707 },
      { name: "Coimbatore", lat: 11.0168, lng: 76.9558 },
      { name: "Madurai", lat: 9.9252, lng: 78.1198 },
      { name: "Tiruchirappalli", lat: 10.7905, lng: 78.7047 },
      { name: "Salem", lat: 11.6643, lng: 78.1460 },
      { name: "Tiruppur", lat: 11.1085, lng: 77.3411 }
    ]
  },
  {
    state: "Telangana",
    cities: [
      { name: "Hyderabad", lat: 17.3850, lng: 78.4867 },
      { name: "Warangal", lat: 17.9689, lng: 79.5941 },
      { name: "Nizamabad", lat: 18.6725, lng: 78.0941 },
      { name: "Karimnagar", lat: 18.4386, lng: 79.1288 }
    ]
  },
  {
    state: "Gujarat",
    cities: [
      { name: "Ahmedabad", lat: 23.0225, lng: 72.5714 },
      { name: "Surat", lat: 21.1702, lng: 72.8311 },
      { name: "Vadodara", lat: 22.3072, lng: 73.1812 },
      { name: "Rajkot", lat: 22.3039, lng: 70.8022 },
      { name: "Gandhinagar", lat: 23.2156, lng: 72.6369 }
    ]
  },
  {
    state: "West Bengal",
    cities: [
      { name: "Kolkata", lat: 22.5726, lng: 88.3639 },
      { name: "Howrah", lat: 22.5769, lng: 88.3186 },
      { name: "Asansol", lat: 23.6740, lng: 86.9520 },
      { name: "Siliguri", lat: 26.7271, lng: 88.3953 }
    ]
  },
  {
    state: "Rajasthan",
    cities: [
      { name: "Jaipur", lat: 26.9124, lng: 75.7873 },
      { name: "Jodhpur", lat: 26.2389, lng: 73.0243 },
      { name: "Udaipur", lat: 24.5854, lng: 73.7125 },
      { name: "Kota", lat: 25.2138, lng: 75.8648 }
    ]
  },
  {
    state: "Andhra Pradesh",
    cities: [
      { name: "Visakhapatnam", lat: 17.6868, lng: 83.2185 },
      { name: "Vijayawada", lat: 16.5062, lng: 80.6480 },
      { name: "Guntur", lat: 16.3067, lng: 80.4365 }
    ]
  },
  {
    state: "Madhya Pradesh",
    cities: [
      { name: "Indore", lat: 22.7196, lng: 75.8577 },
      { name: "Bhopal", lat: 23.2599, lng: 77.4126 },
      { name: "Jabalpur", lat: 23.1815, lng: 79.9864 }
    ]
  },
  {
    state: "Bihar",
    cities: [
      { name: "Patna", lat: 25.5941, lng: 85.1376 },
      { name: "Gaya", lat: 24.7955, lng: 84.9994 }
    ]
  },
  {
    state: "Punjab",
    cities: [
      { name: "Ludhiana", lat: 30.9010, lng: 75.8573 },
      { name: "Amritsar", lat: 31.6340, lng: 74.8723 }
    ]
  },
  {
    state: "Haryana",
    cities: [
      { name: "Gurugram", lat: 28.4595, lng: 77.0266 },
      { name: "Faridabad", lat: 28.4089, lng: 77.3178 }
    ]
  },
  {
    state: "Kerala",
    cities: [
      { name: "Kochi", lat: 9.9312, lng: 76.2673 },
      { name: "Thiruvananthapuram", lat: 8.5241, lng: 76.9366 }
    ]
  },
  {
    state: "Odisha",
    cities: [
      { name: "Bhubaneswar", lat: 20.2961, lng: 85.8245 },
      { name: "Cuttack", lat: 20.4625, lng: 85.8830 }
    ]
  },
  {
    state: "Assam",
    cities: [
      { name: "Guwahati", lat: 26.1445, lng: 91.7362 }
    ]
  },
  {
    state: "Goa",
    cities: [
      { name: "Panaji", lat: 15.4909, lng: 73.8278 }
    ]
  }
];

export const LANGUAGE_MAP: Record<Language, { label: string; native: string }> = {
  en: { label: 'English', native: 'English' },
  hi: { label: 'Hindi', native: 'हिन्दी' },
  mr: { label: 'Marathi', native: 'मराठी' },
  bn: { label: 'Bengali', native: 'বাংলা' },
  ta: { label: 'Tamil', native: 'தமிழ்' },
  te: { label: 'Telugu', native: 'తెలుగు' },
  kn: { label: 'Kannada', native: 'ಕನ್ನಡ' },
  ml: { label: 'Malayalam', native: 'മലയാളം' },
  gu: { label: 'Gujarati', native: 'ગુજરાતી' },
  pa: { label: 'Punjabi', native: 'ਪੰਜਾਬੀ' }
};

export const CATEGORY_DETAILS: Record<
  IssueCategory,
  { label: string; labelInLang: Record<Language, string>; color: string; icon: string }
> = {
  potholes: {
    label: 'Pothole & Road Cracks',
    labelInLang: {
      en: 'Pothole & Road Cracks',
      hi: 'सड़क के गड्ढे और दरारें',
      mr: 'रस्त्यावरील खड्डे',
      bn: 'রাস্তার গর্ত ও ফাটল',
      ta: 'சாலைப் பள்ளங்கள்',
      te: 'రోడ్డు గోతులు',
      kn: 'ರಸ್ತೆ ಗುಂಡಿಗಳು',
      ml: 'റോഡിലെ കുഴികൾ',
      gu: 'રોડ પરના ખાડા',
      pa: 'ਸੜਕ ਦੇ ਟੋਏ'
    },
    color: 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/40 dark:text-amber-300',
    icon: 'Hammer'
  },
  water_leakage: {
    label: 'Water Pipeline Leakage',
    labelInLang: {
      en: 'Water Pipeline Leakage',
      hi: 'पानी की पाइपलाइन का रिसाव',
      mr: 'पाण्याची गळती',
      bn: 'জলের পাইপলাইন লিক',
      ta: 'குடிநீர் குழாய் கசிவு',
      te: 'నీటి పైప్‌లైన్ లీకేజీ',
      kn: 'ನೀರಿನ ಪೈಪ್‌ಲೈನ್ ಸೋರಿಕೆ',
      ml: 'കുടിവെള്ള പൈപ്പ് ചോർച്ച',
      gu: 'પાણીની પાઇપલાઇન લીકેજ',
      pa: 'ਪਾਣੀ ਦੀ ਪਾਈਪ ਲੀਕ'
    },
    color: 'bg-sky-100 text-sky-800 border-sky-300 dark:bg-sky-950/40 dark:text-sky-300',
    icon: 'Droplet'
  },
  garbage_dumping: {
    label: 'Illegal Garbage Dumping',
    labelInLang: {
      en: 'Illegal Garbage Dumping',
      hi: 'अवैध कचरा डंपिंग',
      mr: 'कचरा डंपिंग समस्या',
      bn: 'অবৈধ আবর্জনা ফেলা',
      ta: 'சட்டவிரோத குப்பை கொட்டுதல்',
      te: 'అక్రమ వ్యర్థాలు వేయడం',
      kn: 'ಅಕ್ರಮ ಕಸದ ರಾಶಿ',
      ml: 'മാലിന്യ നിക്ഷേപം',
      gu: 'ગેરકાયદેસર કચરો ફેંકવો',
      pa: 'ਗੈਰ-ਕਾਨੂੰਨੀ ਕੂੜਾ ਸੁੱਟਣਾ'
    },
    color: 'bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/40 dark:text-emerald-300',
    icon: 'Trash2'
  },
  broken_streetlights: {
    label: 'Broken Streetlight',
    labelInLang: {
      en: 'Broken Streetlight',
      hi: 'टूटी स्ट्रीटलाइट',
      mr: 'बंद पथदिवे',
      bn: 'নষ্ট স্ট্রিটলাইট',
      ta: 'பழுதடைந்த தெருவிளக்கு',
      te: 'పనిచేయని వీధి దీపాలు',
      kn: 'ಕೆಟ್ಟ ಬೀದಿ ದೀಪಗಳು',
      ml: 'തെരുവ് വിളക്ക് തകരാർ',
      gu: 'સ્ટ્રીટલાઇટ બંધ હોવી',
      pa: 'ਟੁੱਟੀ ਸਟ੍ਰੀਟ ਲਾਈਟ'
    },
    color: 'bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-950/40 dark:text-yellow-300',
    icon: 'Lightbulb'
  },
  road_damage: {
    label: 'Collapsed Road Damage',
    labelInLang: {
      en: 'Collapsed Road Damage',
      hi: 'क्षतिग्रस्त सड़क',
      mr: 'खराब व खचलेला रस्ता',
      bn: 'ক্ষতিগ্রস্ত রাস্তা',
      ta: 'சேதமடைந்த சாலை',
      te: 'ధ్వంసమైన రహదారి',
      kn: 'ಹಾಳಾದ ರಸ್ತೆ',
      ml: 'റോഡ് തകർച്ച',
      gu: 'બિસ્માર રસ્તા',
      pa: 'ਖਸਤਾਹਾਲ ਸੜਕ'
    },
    color: 'bg-orange-100 text-orange-800 border-orange-300 dark:bg-orange-950/40 dark:text-orange-300',
    icon: 'Construction'
  },
  drainage_issues: {
    label: 'Overflowing Sewage/Drainage',
    labelInLang: {
      en: 'Overflowing Sewage/Drainage',
      hi: 'उफनती नाली/सीवेज',
      mr: 'तुंबलेली गटारे',
      bn: 'নর্দমা উপচে পড়া',
      ta: 'சாக்கடை கழிவு நீர் பெருக்கெடுத்தல்',
      te: 'పొంగిపొర్లుతున్న మురుగునీరు',
      kn: 'ಚರಂಡಿ ನೀರು ಉಕ್ಕುವುದು',
      ml: 'ഓടയിലെ മലിനജല പ്രവാഹം',
      gu: 'ભરાયેલી ગટરો',
      pa: 'ਗੰਦੇ ਪਾਣੀ ਦੀ ਨਿਕਾਸੀ ਸਮੱਸਿਆ'
    },
    color: 'bg-purple-100 text-purple-800 border-purple-300 dark:bg-purple-950/40 dark:text-purple-300',
    icon: 'FlameKindling'
  },
  public_sanitation: {
    label: 'Unhygienic Public Toilet',
    labelInLang: {
      en: 'Unhygienic Public Toilet',
      hi: 'अस्वच्छ सार्वजनिक शौचालय',
      mr: 'सार्वजनिक स्वच्छतागृह समस्या',
      bn: 'অপরিচ্ছন্ন পাবলিক টয়লেট',
      ta: 'சுத்தமில்லாத பொது கழிப்பறை',
      te: 'అపరిశుభ్ర ప్రజా మరుగుదొడ్లు',
      kn: 'ಅಶುಚಿ ಸಾರ್ವಜನಿಕ ಶೌಚಾಲಯ',
      ml: 'വൃത്തിഹീനമായ പൊതു ശൗചാലയം',
      gu: 'અસ્વચ્છ જાહેર શૌચાલય',
      pa: 'ਗੰਦਾ ਜਨਤਕ ਪਖਾਨਾ'
    },
    color: 'bg-teal-100 text-teal-800 border-teal-300 dark:bg-teal-950/40 dark:text-teal-300',
    icon: 'ShowerHead'
  },
  local_infrastructure: {
    label: 'Unsafe Public Infrastructure',
    labelInLang: {
      en: 'Unsafe Public Infrastructure',
      hi: 'असुरक्षित सार्वजनिक ढांचा',
      mr: 'धोकादायक सार्वजनिक इमारत/वास्तू',
      bn: 'অসুরক্ষিত সরকারি পরিকাঠামো',
      ta: 'பாதுகாப்பற்ற பொது கட்டமைப்பு',
      te: 'అసురక్షిత ప్రజా మౌలిక వసతులు',
      kn: 'ಅಸುರಕ್ಷಿತ ಸಾರ್ವಜನಿಕ ಮೂಲಸೌಕರ್ಯ',
      ml: 'അപകടാവസ്ഥയിലായ പൊതു കെട്ടിടങ്ങൾ',
      gu: 'અસુરક્ષિત જાહેર માળખું',
      pa: 'ਅਸੁਰੱਖਿਅਤ ਜਨਤਕ ਢਾਂਚਾ'
    },
    color: 'bg-pink-100 text-pink-800 border-pink-300 dark:bg-pink-950/40 dark:text-pink-300',
    icon: 'Building2'
  },
  traffic_hazards: {
    label: 'Fatal Traffic Hazards/Blind Spot',
    labelInLang: {
      en: 'Fatal Traffic Hazards/Blind Spot',
      hi: 'यातायात के खतरे/ब्लाइंड स्पॉट',
      mr: 'अपघात प्रवण क्षेत्र/ब्लाईंड स्पॉट',
      bn: 'বিপজ্জনক ট্রাফিক স্পট',
      ta: 'விபத்து அபாய பகுதி',
      te: 'ప్రమాదకర ట్రాఫిక్ మలుపులు',
      kn: 'ಅಪಾಯಕಾರಿ ಸಂಚಾರ ತಿರುವುಗಳು',
      ml: 'അപകടകരമായ ട്രാഫിക് പോയിന്റ്',
      gu: 'અકસ્માત સર્જતા ટ્રાફિક પોઇન્ટ',
      pa: 'ਖਤਰਨਾਕ ਟ੍ਰੈਫਿਕ ਬਲਾਈਂਡ ਸਪਾਟ'
    },
    color: 'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/40 dark:text-rose-300',
    icon: 'ShieldAlert'
  }
};

export const SEVERITY_COLORS: Record<IssueSeverity, string> = {
  low: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/30 dark:text-blue-400',
  medium: 'bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-950/30 dark:text-yellow-400',
  high: 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/30 dark:text-orange-400',
  critical: 'bg-rose-100 text-rose-700 border-rose-300 animate-pulse dark:bg-rose-950/40 dark:text-rose-400'
};

export const STATUS_LABELS: Record<IssueStatus, { label: string; labelInLang: Record<Language, string>; color: string }> = {
  reported: {
    label: 'Reported',
    labelInLang: {
      en: 'Reported', hi: 'दर्ज की गई', mr: 'नोंदवली', bn: 'অভিযোগ প্রাপ্ত', ta: 'பதிவு செய்யப்பட்டது', te: 'సమర్పించబడింది', kn: 'ದಾಖಲಾಗಿದೆ', ml: 'രേഖപ്പെടുത്തി', gu: 'નોંધાયેલ', pa: 'ਦਰਜ'
    },
    color: 'bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300'
  },
  agent_verified: {
    label: 'Agent Verified',
    labelInLang: {
      en: 'Agent Verified', hi: 'एजेंट द्वारा सत्यापित', mr: 'एजंट पडताळणी पूर्ण', bn: 'এজেন্ট দ্বারা যাচাইকৃত', ta: 'முகவர் சரிபார்த்தார்', te: 'ఏజెంట్ ధృవీకరించారు', kn: 'ಏಜೆಂಟ್ ಪರಿಶೀಲಿಸಿದ್ದಾರೆ', ml: 'ഏജന്റ് സ്ഥിരീകരിച്ചു', gu: 'એજન્ટ દ્વારા ચકાસાયેલ', pa: 'ਏਜੰਟ ਦੁਆਰਾ ਪੁਸ਼ਟੀ'
    },
    color: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300'
  },
  community_audited: {
    label: 'Community Endorsed',
    labelInLang: {
      en: 'Community Endorsed', hi: 'समुदाय समर्थित', mr: 'नागरिकांचे समर्थन लाभले', bn: 'সম্প্রদায় সমর্থিত', ta: 'குழு ஒப்புதல் பெற்றது', te: 'సముదాయం ఆమోదించింది', kn: 'ಸಮುದಾಯ ಅನುಮೋದಿಸಿದೆ', ml: 'സമൂഹം അംഗീകരിച്ചു', gu: 'સમુદાય સમર્થિત', pa: 'ਭਾਈਚਾਰਕ ਸਮਰਥਨ'
    },
    color: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
  },
  authority_dispatched: {
    label: 'Authority Action Initiated',
    labelInLang: {
      en: 'Authority Dispatched', hi: 'अधिकारी प्रेषित', mr: 'अधिकारी रवाना', bn: 'কর্তৃপক্ষ তৎপর', ta: 'அதிகாரிகள் அனுப்பப்பட்டனர்', te: 'అధికారులు రంగంలోకి దిగారు', kn: 'ಅಧಿಕಾರಿಗಳು ರವಾನೆಯಾಗಿದ್ದಾರೆ', ml: 'ഉദ്യോഗസ്ഥർ രംഗത്ത്', gu: 'અધિકારી રવાના', pa: 'ਅਧਿਕਾਰੀ ਰਵਾਨਾ'
    },
    color: 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
  },
  resolved: {
    label: 'Resolved & Closed',
    labelInLang: {
      en: 'Resolved & Closed', hi: 'हल और बंद', mr: 'समस्या निवारण पूर्ण', bn: 'মীমাংসিত ও বন্ধ', ta: 'தீர்க்கப்பட்டு மூடப்பட்டது', te: 'పరిష్కరించబడింది', kn: 'ಪರಿಹರಿಸಲಾಗಿದೆ', ml: 'പരിഹരിച്ചു', gu: 'ઉકેલાયેલ અને બંધ', pa: 'ਹੱਲ ਅਤੇ ਬੰਦ'
    },
    color: 'bg-sky-100 text-sky-800 dark:bg-sky-950/40 dark:text-sky-300'
  }
};

// Application Interface UI Multilingual Dictionary
export const TRANSLATIONS: Record<string, Record<Language, string>> = {
  app_title: {
    en: 'CivicHero', hi: 'सिविकहीरो', mr: 'सिविकहिरो', bn: 'সিভিকহিরো', ta: 'சிவிக்ஹீரோ', te: 'సివిక్ హీరో', kn: 'ಸಿವಿಕ್ ಹೀರೋ', ml: 'സിവിക് ഹീറോ', gu: 'સિવિકહીરો', pa: 'ਸਿਵਿਕ ਹੀਰੋ'
  },
  tagline: {
    en: 'AI-Powered Hyperlocal Civic Intelligence Platform',
    hi: 'एआई-संचालित हाइपरलोकल नागरिक खुफिया मंच',
    mr: 'एआय-आधारित स्थानिक नागरी बुद्धिमत्ता प्रणाली',
    bn: 'এআই-চালিত হাইপারলোकल নাগরিক বুদ্ধিমত্তা প্ল্যাটফর্ম',
    ta: 'செயற்கை நுண்ணறிவு சார்ந்த உள்ளூர் குடிமைத் தீர்வு தளம்',
    te: 'AI-ఆధారిత స్థానిక పౌర మేధస్సు వేదిక',
    kn: 'AI-ಚಾಲಿತ ಹೈಪರ್ಲೋಕಲ್ ನಾಗರಿಕ ಗುಪ್ತಚರ ವೇದಿಕೆ',
    ml: 'എഐ അധിഷ്ഠിത പ്രാദേശിക പൗര പരിഹാര പ്ലാറ്റ്ഫോം',
    gu: 'એઆઈ-સંચાલિત હાઇપરલોકલ નાગરિક સેલ પ્લેટફોર્મ',
    pa: 'AI-ਸੰਚਾਲਿਤ ਹਾਈਪਰਲੋਕਲ ਨਾਗਰਿਕ ਬੁੱਧੀਮਾਨ ਮੰਚ'
  },
  welcome_msg: {
    en: 'Empowering communities through 8 integrated AI agents.',
    hi: '8 एकीकृत एआई एजेंटों के माध्यम से समुदायों को सशक्त बनाना।',
    mr: '८ एकात्मिक एआय एजंट्सद्वारे नागरिकांचे सबलीकरण.',
    bn: '৮টি সমন্বিত এআই এজেন্টের মাধ্যমে সমাজকে শক্তিশালী করা।',
    ta: '8 ஒருங்கிணைந்த AI முகவர்கள் மூலம் உள்ளூர் சமூகத்தை மேம்படுத்துதல்.',
    te: '8 సమగ్ర AI ఏజెంట్లతో స్థానిక ప్రాంతాల అభివృద్ధి.',
    kn: '8 ಸಂಯೋಜಿತ AI ಏಜೆಂಟ್‌ಗಳ ಮೂಲಕ ಸಮುದಾಯಗಳ ಸಬಲೀಕರಣ.',
    ml: '8 സംയോജിത എഐ ഏജന്റുകൾ വഴി കമ്മ്യൂണിറ്റികളെ ശാക്തീകരിക്കുന്നു.',
    gu: '8 સંકલિત એઆઈ એજન્ટો દ્વારા સમુદાયોને સશક્ત બનાવવું.',
    pa: '8 ਏਕੀਕ੍ਰਿਤ AI ਏਜੰਟਾਂ ਰਾਹੀਂ ਭਾਈਚਾਰਿਆਂ ਨੂੰ ਸਸ਼ਕਤ ਬਣਾਉਣਾ।'
  },
  citizen_tab: {
    en: 'Citizen Portal', hi: 'नागरिक पोर्टल', mr: 'नागरिक दालन', bn: 'নাগরিক পোর্টাল', ta: 'குடிமக்கள் தளம்', te: 'పౌర పోర్టల్', kn: 'ನಾಗರಿಕ ಪೋರ್ಟಲ್', ml: 'സിറ്റിസൺ പോർട്ടൽ', gu: 'નાગરિક પોર્ટલ', pa: 'ਨਾਗਰਿਕ ਪੋਰਟਲ'
  },
  analytics_tab: {
    en: 'Predictive Heatmaps', hi: 'पूर्वानुमानित मानचित्र', mr: 'पूर्वानुमानित विश्लेषण', bn: 'পূর্বাভাস হিটম্যাপ', ta: 'முன்னறிவிப்பு வரைபடம்', te: 'హీట్‌మ్యాప్ విశ్લેషణ', kn: 'ಹೀಟ್‌ಮ್ಯಾಪ್ ವಿಶ್ಲೇಷಣೆ', ml: 'പ്രെഡിക്റ്റീവ് ഹീറ്റ് മാപ്പ്', gu: 'આગાહી નકશો', pa: 'ਭਵਿੱਖਬਾਣੀ ਨਕਸ਼ਾ'
  },
  leaderboard_tab: {
    en: 'Hero Leaderboard', hi: 'लीडरबोर्ड', mr: 'सर्वोत्कृष्ट नागरिक', bn: 'হিরো লিডারবোর্ড', ta: 'தலைவர்கள் அட்டவணை', te: 'నాయకత్వ పట్టిక', kn: 'ನಾಯಕರ ಪಟ್ಟಿ', ml: 'ലീഡർബോർഡ്', gu: 'લીડરબોર્ડ', pa: 'ਲੀਡਰਬੋਰਡ'
  },
  admin_tab: {
    en: 'Authority Terminal', hi: 'प्राधिकरण कंसोल', mr: 'अधिकारी लॉगीन', bn: 'কর্তৃপক্ষ টার্মিনাল', ta: 'அதிகாரிகள் தளம்', te: 'అధికారిక లాగిన్', kn: 'ಅಧಿಕಾರ ಕೊಠಡಿ', ml: 'അതോറിറ്റി ടെർമിനൽ', gu: 'અધિકારી ટર્મિનલ', pa: 'ਅਧਿਕਾਰੀ ਟਰਮੀਨਲ'
  },
  report_button: {
    en: 'Report Local Issue', hi: 'समस्या दर्ज करें', mr: 'समस्या नोंदवा', bn: 'অভিযোগ দায়ের করুন', ta: 'புதிதாக புகாரளி', te: 'సమస్యను నివేదించండి', kn: 'ಹೊಸ ದೂರು ದಾಖಲಿಸಿ', ml: 'പരാതി നൽകുക', gu: 'સમસ્યા નોંધી કરાવો', pa: 'ਸਮੱਸਿਆ ਦਰਜ ਕਰੋ'
  },
  pts: {
    en: 'Points', hi: 'अंक', mr: 'गुण', bn: 'পয়েন্ট', ta: 'புள்ளிகள்', te: 'పాయింట్లు', kn: 'ಅಂಕಗಳು', ml: 'പോയിന്റുകൾ', gu: 'પોઇન્ટ્સ', pa: 'ਅੰਕ'
  },
  lvl: {
    en: 'Level', hi: 'स्तर', mr: 'पातळी', bn: 'লেভেল', ta: 'நிலை', te: 'స్థాయి', kn: 'ಹಂತ', ml: 'ലെവൽ', gu: 'સ્તર', pa: 'ਪੱਧਰ'
  },
  active_issues: {
    en: 'Verified Local Tickets', hi: 'सत्यापित स्थानीय मुद्दे', mr: 'सत्यापित नागरी तक्रारी', bn: 'যাচাইকৃত স্থানীয় অভিযোগ', ta: 'சரிபார்க்கப்பட்ட புகார்கள்', te: 'ధృవీకరించబడిన స్థానిక సమస్యలు', kn: 'ಪರಿಶೀಲಿಸಿದ ಸ್ಥಳೀಯ ದೂರುಗಳು', ml: 'സ്ഥിരീകരിച്ച പരാതികൾ', gu: 'ચકાસાયેલ સ્થાનિક ફરિયાદો', pa: 'ਪੁਸ਼ਟੀ ਕੀਤੇ ਸਥਾਨਕ ਮਾਮਲੇ'
  },
  empty_issues: {
    en: 'Great job! No unresolved issues in this area.',
    hi: 'बहुत बढ़िया! इस क्षेत्र में कोई अनसुलझा मुद्दा नहीं है।',
    mr: 'छान! या भागात सध्यातरी कोणतीही प्रलंबित समस्या नाही.',
    bn: 'চমৎকার! এই এলাকায় কোনো অমীমাংসিত সমস্যা নেই।',
    ta: 'வாழ்த்துகள்! இப்பகுதியில் தீர்க்கப்படாத புகார்கள் எதுவும் இல்லை.',
    te: 'అద్భుతం! ఈ ప్రాంతంలో పరిష్కరించని సమస్యలు ఏవీ లేవు.',
    kn: 'ಅದ್ಭುತ! ಈ ಭಾಗದಲ್ಲಿ ಯಾವುದೇ ಬಾಕಿ ಇರುವ ದೂರುಗಳಿಲ್ಲ.',
    ml: 'മികച്ച പ്രവർത്തനം! ഈ പ്രദേശത്ത് നിലവിൽ മറ്റ് പ്രശ്നങ്ങൾ ഒന്നും തന്നെയില്ല.',
    gu: 'સરસ કામ! આ વિસ્તારમાં કોઈ વણઉકેલાયેલી સમસ્યા નથી.',
    pa: 'ਬਹੁਤ ਵਧੀਆ! ਇਸ ਖੇਤਰ ਵਿੱਚ ਕੋਈ ਅਣਸੁਲਝੀ ਸਮੱਸਿਆ ਨਹੀਂ ਹੈ।'
  },
  trust_score_label: {
    en: 'Trust Index', hi: 'विश्वसनीयता सूचकांक', mr: 'विश्वासार्हता', bn: 'বিশ্বাসযোগ্যতা', ta: 'நம்பகத்தன்மை', te: 'విశ్వసనీయత స్కోరు', kn: 'ವಿಶ್ವಾಸಾರ್ಹತೆ ಸ್ಕೋರ್', ml: 'വിശ്വാസ്യത സൂചിക', gu: 'વિશ્વાસપાત્રતા સ્કોર', pa: 'ਭਰੋਸੇਯੋਗਤਾ ਸਕੋਰ'
  },
  affected_citizens_label: {
    en: 'Commuters Impacted', hi: 'प्रभावित नागरिक', mr: 'बाधित रहिवासी', bn: 'ক্ষতিগ্রস্ত নাগরিক', ta: 'பாதிக்கப்பட்ட மக்கள்', te: 'ప్రభావిత ప్రజలు', kn: 'ಬಾಧಿತ ನಾಗರಿಕರು', ml: 'ബാധിക്കപ്പെടുന്ന ജനങ്ങൾ', gu: 'અસરગ્રસ્ત નાગરિકો', pa: 'ਪ੍ਰਭਾਵਿਤ ਨਾਗਰਿਕ'
  },
  action_plan_label: {
    en: 'AI Resolution Plan', hi: 'एआई समाधान कार्ययोजना', mr: 'एआय कृती आराखडा', bn: 'এআই সমাধান পরিকল্পনা', ta: 'செயற்கை நுண்ணறிவு தீர்வுத் திட்டம்', te: 'AI నివారణ ప్రణాళిక', kn: 'AI ಪರಿಹಾರ ಯೋಜನೆ', ml: 'എഐ പരിഹാര പദ്ധതി', gu: 'એઆઈ ઉકેલ આયોજન', pa: 'AI ਸਮਾਧਾਨ ਯੋਜਨਾ'
  },
  routing_agency_label: {
    en: 'Assigned Municipal Agency', hi: 'सौंपी गई नगर पालिका एजेंसी', mr: 'जबाबदार शासकीय संस्था', bn: 'দ্বায়িত্বপ্রাপ্ত সরকারি বিভাগ', ta: 'நியமிக்கப்பட்ட அரசுத் துறை', te: 'కేటాయించిన మునిసిపల్ విభాగం', kn: 'ನಿಯೋಜಿತ ಸರ್ಕಾರಿ ಸಂಸ್ಥೆ', ml: 'ചുമതലയുള്ള നഗരസഭ വിഭാഗം', gu: 'સોંપાયેલ મ્યુનિસિપલ એજન્સી', pa: 'ਨਿਯੁਕਤ ਨਗਰ ਪਾਲਿਕਾ ਵਿਭਾਗ'
  }
};
