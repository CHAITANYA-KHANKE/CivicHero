import React, { useState, useRef, useEffect } from 'react';
import { Language, CitizenProfile, FontSize } from '../types';
import { LANGUAGE_MAP, TRANSLATIONS } from '../utils';
import { Shield, Award, Languages, RefreshCw, BarChart2, Users, FileText, Type } from 'lucide-react';

interface NavbarProps {
  currentLang: Language;
  onLangChange: (lang: Language) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  profile: CitizenProfile;
  onRefresh: () => void;
  isRefreshing: boolean;
  fontSize: FontSize;
  onFontSizeChange: (size: FontSize) => void;
}

export default function Navbar({
  currentLang,
  onLangChange,
  activeTab,
  setActiveTab,
  profile,
  onRefresh,
  isRefreshing,
  fontSize,
  onFontSizeChange
}: NavbarProps) {
  const t = (key: string) => TRANSLATIONS[key]?.[currentLang] || TRANSLATIONS[key]?.['en'] || key;
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isFontOpen, setIsFontOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const fontDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
      if (fontDropdownRef.current && !fontDropdownRef.current.contains(event.target as Node)) {
        setIsFontOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#09090b]/90 backdrop-blur-md border-b border-zinc-800/80 shadow-sm transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('citizen')}>
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-sans font-bold text-xl">
              CH
            </div>
            <div>
              <span className="font-sans font-extrabold tracking-tight text-xl text-zinc-100 block leading-none">
                {t('app_title')}
              </span>
              <span className="font-mono text-[9px] text-emerald-400 font-semibold tracking-wider uppercase">
                Active Civic Intel
              </span>
            </div>
          </div>

          {/* Navigation Tabs - Desktop */}
          <nav className="hidden md:flex items-center space-x-2">
            <button
              onClick={() => setActiveTab('citizen')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'citizen'
                  ? 'bg-zinc-800/80 text-white border border-zinc-700/50'
                  : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100 border border-transparent'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>{t('citizen_tab')}</span>
            </button>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'analytics'
                  ? 'bg-zinc-800/80 text-white border border-zinc-700/50'
                  : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100 border border-transparent'
              }`}
            >
              <BarChart2 className="w-4 h-4" />
              <span>{t('analytics_tab')}</span>
            </button>

            <button
              onClick={() => setActiveTab('leaderboard')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'leaderboard'
                  ? 'bg-zinc-800/80 text-white border border-zinc-700/50'
                  : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100 border border-transparent'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>{t('leaderboard_tab')}</span>
            </button>

            <button
              onClick={() => setActiveTab('admin')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
                activeTab === 'admin'
                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100 border border-transparent'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>{t('admin_tab')}</span>
            </button>
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center space-x-3">
            {/* Sync Status Button */}
            <button
              onClick={onRefresh}
              disabled={isRefreshing}
              className="p-2 text-zinc-400 hover:text-emerald-400 rounded-lg hover:bg-zinc-900 transition-colors cursor-pointer"
              title="Synching data with local state database"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-emerald-400' : ''}`} />
            </button>

            {/* Language Switcher Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center space-x-1 px-3 py-1.5 border border-zinc-800 rounded-lg text-xs font-semibold bg-zinc-900/50 hover:bg-zinc-800/50 text-zinc-300 transition-colors cursor-pointer"
              >
                <Languages className="w-3.5 h-3.5 text-emerald-400" />
                <span>{LANGUAGE_MAP[currentLang].native}</span>
              </button>
              {isLangOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-44 bg-zinc-950 border border-zinc-800 rounded-xl shadow-xl py-1 transition-all duration-150 z-50 animate-fade-in">
                  {(Object.keys(LANGUAGE_MAP) as Language[]).map(lang => (
                    <button
                      key={lang}
                      onClick={() => {
                        onLangChange(lang);
                        setIsLangOpen(false);
                      }}
                      className={`w-full text-left px-4 py-1.5 text-xs font-medium hover:bg-zinc-900 flex items-center justify-between cursor-pointer ${
                        currentLang === lang ? 'text-emerald-400 bg-emerald-500/5' : 'text-zinc-300'
                      }`}
                    >
                      <span>{LANGUAGE_MAP[lang].native}</span>
                      <span className="text-[10px] text-zinc-500 uppercase font-mono">{lang}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Font Size Adjuster Dropdown */}
            <div className="relative" ref={fontDropdownRef}>
              <button
                onClick={() => setIsFontOpen(!isFontOpen)}
                className="flex items-center space-x-1 px-3 py-1.5 border border-zinc-800 rounded-lg text-xs font-semibold bg-zinc-900/50 hover:bg-zinc-800/50 text-zinc-300 transition-colors cursor-pointer"
                title="Adjust application font size"
              >
                <Type className="w-3.5 h-3.5 text-emerald-400" />
                <span className="capitalize">{fontSize === 'base' ? 'Normal' : fontSize}</span>
              </button>
              {isFontOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-36 bg-zinc-950 border border-zinc-800 rounded-xl shadow-xl py-1 transition-all duration-150 z-50 animate-fade-in">
                  <div className="px-3 py-1 text-[10px] text-zinc-500 font-bold uppercase tracking-wider border-b border-zinc-900 mb-1">
                    Font Size
                  </div>
                  {[
                    { value: 'sm', label: 'A- Small' },
                    { value: 'base', label: 'A Normal' },
                    { value: 'lg', label: 'A+ Large' },
                    { value: 'xl', label: 'A++ Extra' }
                  ].map(item => (
                    <button
                      key={item.value}
                      onClick={() => {
                        onFontSizeChange(item.value as FontSize);
                        setIsFontOpen(false);
                      }}
                      className={`w-full text-left px-4 py-1.5 text-xs font-medium hover:bg-zinc-900 flex items-center justify-between cursor-pointer ${
                        fontSize === item.value ? 'text-emerald-400 bg-emerald-500/5' : 'text-zinc-300'
                      }`}
                    >
                      <span>{item.label}</span>
                      {fontSize === item.value && (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* User Gamification Stats Pill */}
            <div className="flex items-center space-x-2 bg-zinc-900 border border-zinc-800 rounded-full px-3.5 py-1.5 shadow-sm">
              <Award className="w-4 h-4 text-emerald-400" />
              <div className="leading-none flex flex-col items-start">
                <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-500">
                  Lvl {profile.level}
                </span>
                <span className="text-xs font-extrabold font-mono text-zinc-200">
                  {profile.points} pts
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation - Mobile Rail */}
      <div className="md:hidden flex justify-around border-t border-zinc-850 bg-[#09090b]/95 py-1 px-2">
        <button
          onClick={() => setActiveTab('citizen')}
          className={`flex flex-col items-center justify-center flex-1 py-1 text-[10px] font-medium transition-colors cursor-pointer ${
            activeTab === 'citizen' ? 'text-emerald-400' : 'text-zinc-400 hover:text-zinc-100'
          }`}
        >
          <FileText className="w-5 h-5 mb-0.5" />
          <span>{t('citizen_tab')}</span>
        </button>

        <button
          onClick={() => setActiveTab('analytics')}
          className={`flex flex-col items-center justify-center flex-1 py-1 text-[10px] font-medium transition-colors cursor-pointer ${
            activeTab === 'analytics' ? 'text-emerald-400' : 'text-zinc-400 hover:text-zinc-100'
          }`}
        >
          <BarChart2 className="w-5 h-5 mb-0.5" />
          <span>Intel</span>
        </button>

        <button
          onClick={() => setActiveTab('leaderboard')}
          className={`flex flex-col items-center justify-center flex-1 py-1 text-[10px] font-medium transition-colors cursor-pointer ${
            activeTab === 'leaderboard' ? 'text-emerald-400' : 'text-zinc-400 hover:text-zinc-100'
          }`}
        >
          <Users className="w-5 h-5 mb-0.5" />
          <span>Leaderboard</span>
        </button>

        <button
          onClick={() => setActiveTab('admin')}
          className={`flex flex-col items-center justify-center flex-1 py-1 text-[10px] font-medium transition-colors cursor-pointer ${
            activeTab === 'admin' ? 'text-amber-400' : 'text-zinc-400 hover:text-zinc-100'
          }`}
        >
          <Shield className="w-5 h-5 mb-0.5" />
          <span>Admin</span>
        </button>
      </div>
    </header>
  );
}
