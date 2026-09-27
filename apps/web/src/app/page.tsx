'use client';

import React, { useState } from 'react';
import {
  Tractor,
  Wheat,
  Users,
  Wallet,
  MapPin,
  Sun,
  Mic,
  Search,
  ArrowRight,
  Phone,
  ChevronRight,
  Sprout,
  Check,
  X,
  Store,
} from 'lucide-react';

export type RoleType = 'FARMER' | 'TRACTOR_OWNER' | 'WORKER' | 'SUPPLIER';
export type NavTab = 'home' | 'farm' | 'work' | 'market' | 'money';

interface ActionItem {
  id: string;
  type: 'BOOKING' | 'WORKER' | 'INPUT' | 'PAYMENT' | 'ADVISORY';
  title: string;
  titleTe: string;
  subtitle: string;
  subtitleTe: string;
  time: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  actionLabel: string;
  actionLabelTe: string;
  icon: any;
  color: string;
  status: 'PENDING' | 'CONFIRMED' | 'DISMISSED';
}

export default function RuralConnectHomePage() {
  const [lang, setLang] = useState<'en' | 'te'>('en');
  const [activeRole, setActiveRole] = useState<RoleType>('FARMER');
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedMachine, setSelectedMachine] = useState<any>(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [voiceListening, setVoiceListening] = useState(false);

  // Today's Action Center items
  const [actionItems, setActionItems] = useState<ActionItem[]>([
    {
      id: 'act-1',
      type: 'BOOKING',
      title: 'Tractor Booking Confirmation',
      titleTe: 'ట్రాక్టర్ బుకింగ్ నిర్ధారణ',
      subtitle: 'Mahindra 575 DI arrives at 9:00 AM for Cotton Spraying',
      subtitleTe: 'మహీంద్రా 575 DI ఉదయం 9:00 గంటలకు మందు పిచికారీకి వస్తుంది',
      time: '9:00 AM Today',
      priority: 'HIGH',
      actionLabel: 'Confirm & Track',
      actionLabelTe: 'నిర్ధారించండి & ట్రాక్ చేయండి',
      icon: Tractor,
      color: 'bg-emerald-600',
      status: 'PENDING',
    },
    {
      id: 'act-2',
      type: 'WORKER',
      title: '6 Workers Ready for Weeding',
      titleTe: 'కలుపు తీతకు 6 మంది కూలీలు సిద్ధం',
      subtitle: 'Laxman Naik and team accepted work request (₹450/day)',
      subtitleTe: 'లక్ష్మణ్ నాయక్ బృందం పని అభ్యర్థనను అంగీకరించారు (₹450/రోజు)',
      time: 'Starts 7:30 AM',
      priority: 'HIGH',
      actionLabel: 'Accept Team',
      actionLabelTe: 'ఆమోదించండి',
      icon: Users,
      color: 'bg-amber-600',
      status: 'PENDING',
    },
    {
      id: 'act-3',
      type: 'INPUT',
      title: 'Fertilizer Ready for Pickup',
      titleTe: 'ఎరువులు సేకరణకు సిద్ధంగా ఉన్నాయి',
      subtitle: '2 Bags Urea reserved at Sri Venkateshwara Hub, Tandur',
      subtitleTe: 'శ్రీ వెంకటేశ్వర హబ్, తాండూరు వద్ద 2 బస్తాల యూరియా సిద్ధం',
      time: 'Expires Tomorrow',
      priority: 'MEDIUM',
      actionLabel: 'View Location',
      actionLabelTe: 'స్థలం చూడండి',
      icon: Sprout,
      color: 'bg-blue-600',
      status: 'PENDING',
    },
    {
      id: 'act-4',
      type: 'PAYMENT',
      title: 'Cotton Sale Payment Received',
      titleTe: 'పత్తి విక్రయ చెల్లింపు జమయింది',
      subtitle: '₹14,500 settled into Bank of India Account (Ending **4021)',
      subtitleTe: 'బ్యాంక్ ఆఫ్ ఇండియా ఖాతాలో ₹14,500 జమ చేయబడ్డాయి',
      time: 'Yesterday',
      priority: 'LOW',
      actionLabel: 'View Receipt',
      actionLabelTe: 'రసీదు చూడండి',
      icon: Wallet,
      color: 'bg-emerald-700',
      status: 'CONFIRMED',
    },
  ]);

  const toggleActionStatus = (id: string) => {
    setActionItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'CONFIRMED' ? 'PENDING' : 'CONFIRMED' }
          : item
      )
    );
  };

  const handleVoiceSearch = () => {
    setVoiceListening(true);
    setTimeout(() => {
      setVoiceListening(false);
      setSearchQuery('Tractor for ploughing tomorrow');
    }, 2000);
  };

  const MACHINES = [
    {
      id: 'm-1',
      name: 'Mahindra 575 DI (45 HP)',
      nameTe: 'మహీంద్రా 575 DI (45 HP)',
      owner: 'Suresh Reddy (Tangipalli)',
      ownerTe: 'సురేష్ రెడ్డి (తాంగిపల్లి)',
      phone: '98481 12233',
      distance: '2.5 km away',
      distanceTe: '2.5 కి.మీ దూరం',
      rate: '₹850 / hour',
      rateTe: '₹850 / గంటకు',
      rating: '4.9 ★ (140+ jobs)',
      tools: ['Rotavator', 'Plough', 'Trailer'],
      toolsTe: ['రోటవేటర్', 'నాగలి', 'ట్రాలీ'],
      status: 'Available Today',
      statusTe: 'ఈరోజు అందుబాటులో ఉంది',
    },
    {
      id: 'm-2',
      name: 'John Deere 5050 D (50 HP)',
      nameTe: 'జాన్ డీర్ 5050 D (50 HP)',
      owner: 'Ramesh Goud (Malkapur)',
      ownerTe: 'రమేష్ గౌడ్ (మల్కాపూర్)',
      phone: '98482 23344',
      distance: '4.8 km away',
      distanceTe: '4.8 కి.మీ దూరం',
      rate: '₹950 / hour',
      rateTe: '₹950 / గంటకు',
      rating: '4.8 ★ (95 jobs)',
      tools: ['Disc Harrow', 'Cultivator', 'Seed Drill'],
      toolsTe: ['డిస్క్ హారో', 'కల్టివేటర్', 'విత్తన యంత్రం'],
      status: 'Available Tomorrow',
      statusTe: 'రేపు అందుబాటులో ఉంది',
    },
    {
      id: 'm-3',
      name: 'Swaraj 744 FE (48 HP)',
      nameTe: 'స్వరాజ్ 744 FE (48 HP)',
      owner: 'Anji Reddy (Tandur)',
      ownerTe: 'అంజిరెడ్డి (తాండూరు)',
      phone: '98483 34455',
      distance: '6.1 km away',
      distanceTe: '6.1 కి.మీ దూరం',
      rate: '₹800 / hour',
      rateTe: '₹800 / గంటకు',
      rating: '4.7 ★ (80 jobs)',
      tools: ['Plough', 'Trailer'],
      toolsTe: ['నాగలి', 'ట్రాలీ'],
      status: 'Available Today',
      statusTe: 'ఈరోజు అందుబాటులో ఉంది',
    },
  ];

  const WORKERS_LIST = [
    {
      name: 'Laxman Naik Team (6 Workers)',
      nameTe: 'లక్ష్మణ్ నాయక్ బృందం (6 గురు)',
      skill: 'Cotton Weeding & Harvesting',
      skillTe: 'పత్తి కలుపు & కోత పనులు',
      rate: '₹450 / person / day',
      village: 'Kotbaspalli (3 km)',
      phone: '98483 44556',
    },
    {
      name: 'Mallaiah & 4 Workers',
      nameTe: 'మల్లయ్య & 4 గురు కూలీలు',
      skill: 'Paddy Sowing & Spraying',
      skillTe: 'వరి నాట్లు & మందు పిచికారీ',
      rate: '₹500 / person / day',
      village: 'Tangipalli (1 km)',
      phone: '98484 55667',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F9F5] text-stone-800 pb-24">
      {/* 1. TOP PEACEFUL VILLAGE HEADER */}
      <header className="bg-white border-b border-[#E2E8DE] sticky top-0 z-30 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo & Village Identity */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-700 text-white flex items-center justify-center shadow-md font-bold text-xl">
              🌾
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-bold text-lg text-emerald-950 tracking-tight">
                  RuralConnect
                </span>
                <span className="text-xs bg-emerald-100 text-emerald-800 font-semibold px-2 py-0.5 rounded-full">
                  గ్రామ సేవ
                </span>
              </div>
              <div className="flex items-center text-xs text-stone-500 font-medium">
                <MapPin className="w-3.5 h-3.5 text-emerald-600 mr-1 inline" />
                Tangipalli, Vikarabad
              </div>
            </div>
          </div>

          {/* Weather, Audio & Language Toggle */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Live Weather Pill */}
            <div className="hidden sm:flex items-center space-x-1.5 bg-amber-50 border border-amber-200 text-amber-900 px-3 py-1.5 rounded-full text-xs font-semibold">
              <Sun className="w-4 h-4 text-amber-500" />
              <span>29°C Sunny • 🌤️ Good for Spraying</span>
            </div>

            {/* Language Switcher */}
            <button
              onClick={() => setLang(lang === 'en' ? 'te' : 'en')}
              className="px-3 py-1.5 rounded-xl border border-stone-300 text-xs font-bold text-stone-700 bg-stone-50 hover:bg-stone-100 transition shadow-sm flex items-center space-x-1"
            >
              <span>{lang === 'en' ? '🇮🇳 తెలుగు' : '🇬🇧 English'}</span>
            </button>

            {/* Helpline Voice/Call */}
            <a
              href="tel:1800123456"
              className="p-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition border border-emerald-200"
              title="Kisan Village Helpline"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 2. ROLE SELECTOR (Simple, large touch buttons) */}
        <div className="bg-[#F0F4EC] border-t border-[#E2E8DE] px-4 py-2">
          <div className="max-w-5xl mx-auto flex items-center justify-between overflow-x-auto no-scrollbar space-x-2">
            <span className="text-xs font-bold text-stone-600 uppercase tracking-wider whitespace-nowrap mr-1">
              {lang === 'en' ? 'My Role:' : 'నా పాత్ర:'}
            </span>
            <div className="flex space-x-2">
              {[
                { key: 'FARMER', label: '👨‍🌾 Farmer', labelTe: '👨‍🌾 రైతు' },
                { key: 'TRACTOR_OWNER', label: '🚜 Tractor Owner', labelTe: '🚜 ట్రాక్టర్ యజమాని' },
                { key: 'WORKER', label: '👷 Farm Worker', labelTe: '👷 వ్యవసాయ కూలీ' },
                { key: 'SUPPLIER', label: '🏪 Agri Shop', labelTe: '🏪 ఎరువుల దుకాణం' },
              ].map((role) => (
                <button
                  key={role.key}
                  onClick={() => setActiveRole(role.key as RoleType)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap shadow-sm ${
                    activeRole === role.key
                      ? 'bg-emerald-700 text-white shadow-emerald-700/20'
                      : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  {lang === 'en' ? role.label : role.labelTe}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* 3. MAIN CONTENT CONTAINER */}
      <main className="max-w-5xl mx-auto px-4 pt-4 space-y-6">
        {/* UNIFIED NATURAL VOICE & TEXT SEARCH (Large & Friendly) */}
        <div className="bg-white rounded-3xl p-3 sm:p-4 border border-[#E2E8DE] shadow-sm">
          <div className="relative flex items-center">
            <Search className="w-5 h-5 text-stone-400 absolute left-3.5 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'en'
                  ? 'Search tractor, worker, seeds, fertilizer, repair, spray...'
                  : 'ట్రాక్టర్, కూలీలు, విత్తనాలు, ఎరువులు, రిపేర్ వెతకండి...'
              }
              className="w-full pl-11 pr-24 py-3 bg-[#F9FBF7] rounded-2xl border border-stone-200 text-stone-800 placeholder-stone-400 text-sm sm:text-base font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
            />
            {/* Voice Mic Button */}
            <button
              onClick={handleVoiceSearch}
              className={`absolute right-2 px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition ${
                voiceListening
                  ? 'bg-red-500 text-white animate-pulse'
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
              }`}
            >
              <Mic className="w-4 h-4" />
              <span className="hidden sm:inline">
                {voiceListening ? 'Listening...' : lang === 'en' ? 'Voice' : 'వాయిస్'}
              </span>
            </button>
          </div>

          {/* Quick Suggestion Pills */}
          <div className="flex items-center space-x-2 mt-3 overflow-x-auto no-scrollbar text-xs font-semibold">
            <span className="text-stone-400 whitespace-nowrap">
              {lang === 'en' ? 'Quick:' : 'త్వరిత:'}
            </span>
            {[
              { en: '🚜 Rent 50HP Tractor', te: '🚜 50HP ట్రాక్టర్ అద్దె' },
              { en: '👷 5 Weeding Workers', te: '👷 5 గురు కలుపు కూలీలు' },
              { en: '🌾 Urea & DAP Bags', te: '🌾 యూరియా & డీఏపీ' },
              { en: '💧 Borewell Repair', te: '💧 బోరు మోటార్ రిపేర్' },
            ].map((pill, i) => (
              <button
                key={i}
                onClick={() => setSearchQuery(lang === 'en' ? pill.en : pill.te)}
                className="px-3 py-1 bg-stone-100 hover:bg-emerald-50 hover:text-emerald-700 text-stone-600 rounded-lg whitespace-nowrap transition border border-stone-200"
              >
                {lang === 'en' ? pill.en : pill.te}
              </button>
            ))}
          </div>
        </div>

        {/* 4. TODAY'S ACTION CENTER (What do I need to do today?) */}
        {activeTab === 'home' && (
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                <h2 className="text-lg sm:text-xl font-black text-stone-900 tracking-tight">
                  {lang === 'en' ? 'Today’s Priorities' : 'ఈరోజు చేయవలసిన ముఖ్యమైన పనులు'}
                </h2>
              </div>
              <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-full">
                {actionItems.filter((a) => a.status === 'PENDING').length}{' '}
                {lang === 'en' ? 'Pending Actions' : 'మిగిలి ఉన్నవి'}
              </span>
            </div>

            {/* Action Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {actionItems.map((item) => {
                const IconComponent = item.icon;
                const isConfirmed = item.status === 'CONFIRMED';
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl p-4 border transition duration-200 shadow-sm ${
                      isConfirmed
                        ? 'bg-stone-50 border-stone-200 opacity-80'
                        : 'bg-white border-emerald-200 hover:border-emerald-400 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <div
                          className={`w-11 h-11 rounded-2xl flex items-center justify-center text-white shadow-sm flex-shrink-0 ${item.color}`}
                        >
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-stone-100 text-stone-700">
                              {item.time}
                            </span>
                            {item.priority === 'HIGH' && (
                              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-red-100 text-red-700">
                                {lang === 'en' ? 'Urgent' : 'అత్యవసరం'}
                              </span>
                            )}
                          </div>
                          <h3 className="font-bold text-stone-900 text-base mt-1">
                            {lang === 'en' ? item.title : item.titleTe}
                          </h3>
                          <p className="text-xs sm:text-sm text-stone-600 mt-0.5 leading-snug">
                            {lang === 'en' ? item.subtitle : item.subtitleTe}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3.5 pt-3 border-t border-stone-100 flex items-center justify-between">
                      <button
                        onClick={() => toggleActionStatus(item.id)}
                        className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center space-x-1.5 transition ${
                          isConfirmed
                            ? 'bg-stone-200 text-stone-600'
                            : 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm'
                        }`}
                      >
                        {isConfirmed ? (
                          <>
                            <Check className="w-4 h-4 text-emerald-700" />
                            <span>{lang === 'en' ? 'Completed' : 'పూర్తయింది'}</span>
                          </>
                        ) : (
                          <>
                            <span>{lang === 'en' ? item.actionLabel : item.actionLabelTe}</span>
                            <ArrowRight className="w-3.5 h-3.5 ml-1" />
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => toggleActionStatus(item.id)}
                        className="text-xs text-stone-400 hover:text-stone-600 font-semibold"
                      >
                        {isConfirmed ? (lang === 'en' ? 'Undo' : 'రద్దు') : (lang === 'en' ? 'Dismiss' : 'వదిలివేయండి')}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* 5. FARM-CENTRIC DIGITAL TWIN SUMMARY */}
        {activeRole === 'FARMER' && (
          <section className="bg-gradient-to-br from-emerald-800 to-green-900 text-white rounded-3xl p-5 sm:p-6 shadow-md">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="bg-emerald-700/80 text-emerald-100 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    {lang === 'en' ? 'Active Farm Digital Record' : 'నా వ్యవసాయ రికార్డు'}
                  </span>
                  <span className="bg-emerald-400 text-emerald-950 px-2.5 py-0.5 rounded-full text-xs font-bold">
                    🟢 {lang === 'en' ? 'On Track' : 'సజావుగా సాగుతుంది'}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black mt-2">
                  {lang === 'en' ? 'Ravi’s Cotton Field (5.2 Acres)' : 'రవి గారి పత్తి చేను (5.2 ఎకరాలు)'}
                </h2>
                <p className="text-xs sm:text-sm text-emerald-100 mt-1">
                  📍 Tangipalli Survey #142/B • Stage: Pre-Flowering • Sowing: 42 days ago
                </p>
              </div>

              <div className="flex items-center space-x-2 bg-emerald-950/40 p-3 rounded-2xl border border-emerald-600/40">
                <div className="text-right">
                  <div className="text-xs text-emerald-200">{lang === 'en' ? 'Season Expense' : 'ఈ సీజన్ ఖర్చు'}</div>
                  <div className="text-lg font-black text-amber-300">₹18,400</div>
                </div>
                <div className="h-8 w-px bg-emerald-700 mx-1" />
                <div className="text-right">
                  <div className="text-xs text-emerald-200">{lang === 'en' ? 'Est. Harvest' : 'అంచనా దిగుబడి'}</div>
                  <div className="text-lg font-black text-white">45 Quintals</div>
                </div>
              </div>
            </div>

            {/* Quick 4-Step Agricultural Progress Bar */}
            <div className="mt-5 pt-4 border-t border-emerald-700/60">
              <div className="flex justify-between text-xs font-semibold mb-2 text-emerald-100">
                <span>1. భూమి తయారీ ✓</span>
                <span>2. విత్తనం ✓</span>
                <span className="text-amber-300 font-bold">3. మందు పిచికారీ (ఈరోజు) →</span>
                <span>4. కోత (నవంబర్)</span>
              </div>
              <div className="w-full bg-emerald-950 rounded-full h-2.5 overflow-hidden">
                <div className="bg-amber-400 h-2.5 rounded-full" style={{ width: '65%' }} />
              </div>
            </div>
          </section>
        )}

        {/* 6. NEARBY TRACTORS & MACHINERY DISPATCH */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg sm:text-xl font-black text-stone-900 tracking-tight">
                {lang === 'en' ? '🚜 Nearby Tractors Ready for Hire' : '🚜 అద్దెకు అందుబాటులో ఉన్న ట్రాక్టర్లు'}
              </h2>
              <p className="text-xs text-stone-500">
                {lang === 'en'
                  ? 'Verified local owners with fixed rates per hour'
                  : 'గంటల ప్రాతిపదికన స్థానిక రైతు యజమానుల ట్రాక్టర్లు'}
              </p>
            </div>
            <button
              onClick={() => setActiveTab('market')}
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center"
            >
              {lang === 'en' ? 'View All (12)' : 'అన్నీ చూడండి (12)'}
              <ChevronRight className="w-4 h-4 ml-0.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {MACHINES.map((machine) => (
              <div
                key={machine.id}
                className="bg-white rounded-2xl p-4 border border-[#E2E8DE] shadow-sm hover:border-emerald-300 hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-bold text-stone-900 text-base">
                        {lang === 'en' ? machine.name : machine.nameTe}
                      </h3>
                      <p className="text-xs text-stone-600 mt-0.5 font-medium">
                        👤 {lang === 'en' ? machine.owner : machine.ownerTe}
                      </p>
                    </div>
                    <span className="text-xs bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold px-2 py-0.5 rounded-lg whitespace-nowrap">
                      {lang === 'en' ? machine.status : machine.statusTe}
                    </span>
                  </div>

                  <div className="mt-3 bg-stone-50 p-2.5 rounded-xl text-xs space-y-1">
                    <div className="flex justify-between text-stone-700 font-medium">
                      <span>{lang === 'en' ? 'Distance:' : 'దూరం:'}</span>
                      <span className="font-bold text-emerald-800">{lang === 'en' ? machine.distance : machine.distanceTe}</span>
                    </div>
                    <div className="flex justify-between text-stone-700 font-medium">
                      <span>{lang === 'en' ? 'Rate:' : 'అద్దె రేటు:'}</span>
                      <span className="font-black text-stone-900 text-sm">{lang === 'en' ? machine.rate : machine.rateTe}</span>
                    </div>
                    <div className="flex justify-between text-stone-500">
                      <span>{lang === 'en' ? 'Attachments:' : 'పరికరాలు:'}</span>
                      <span className="font-medium text-stone-700 truncate max-w-[140px]">
                        {(lang === 'en' ? machine.tools : machine.toolsTe).join(', ')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center space-x-2">
                  <button
                    onClick={() => {
                      setSelectedMachine(machine);
                      setBookingModalOpen(true);
                    }}
                    className="flex-1 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm rounded-xl shadow-sm transition text-center"
                  >
                    {lang === 'en' ? 'Book Tractor' : 'ట్రాక్టర్ బుక్ చేయండి'}
                  </button>
                  <a
                    href={`tel:${machine.phone}`}
                    className="p-2.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl transition border border-stone-200"
                    title="Call Owner"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. LOCAL FARM WORKERS & CREWS */}
        <section className="bg-white rounded-3xl p-5 border border-[#E2E8DE] shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-black text-stone-900">
                {lang === 'en' ? '👷 Village Work Force & Labour Groups' : '👷 వ్యవసాయ కూలీల బృందాలు'}
              </h2>
              <p className="text-xs text-stone-500">
                {lang === 'en'
                  ? 'Request skilled local groups for weeding, sowing, spray, or harvest'
                  : 'పనుల కోసం సమీప గ్రామ కూలీల గ్రూపులు'}
              </p>
            </div>
            <button className="px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-sm transition">
              {lang === 'en' ? '+ Post Work Need' : '+ పని కావాలని పోస్ట్ చేయండి'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {WORKERS_LIST.map((w, idx) => (
              <div
                key={idx}
                className="p-3.5 bg-stone-50 rounded-2xl border border-stone-200 flex items-center justify-between"
              >
                <div className="space-y-0.5">
                  <div className="font-bold text-sm text-stone-900">{lang === 'en' ? w.name : w.nameTe}</div>
                  <div className="text-xs text-emerald-700 font-semibold">{lang === 'en' ? w.skill : w.skillTe}</div>
                  <div className="text-xs text-stone-500">📍 {w.village} • {w.rate}</div>
                </div>
                <a
                  href={`tel:${w.phone}`}
                  className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-sm flex items-center space-x-1"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'Call' : 'కాల్ చేయండి'}</span>
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* 8. KNOWLEDGE & MARKET ADVISORY */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Market Mandi Price card */}
          <div className="bg-amber-50/60 rounded-3xl p-5 border border-amber-200 shadow-sm">
            <div className="flex items-center space-x-2 text-amber-900 font-bold text-base mb-2">
              <span>🌾</span>
              <h3>{lang === 'en' ? 'Today Tandur Mandi Rates' : 'ఈరోజు తాండూరు మార్కెట్ ధరలు'}</h3>
            </div>
            <div className="space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between bg-white p-2.5 rounded-xl border border-amber-100 font-medium">
                <span className="text-stone-800 font-bold">Cotton (పత్తి)</span>
                <span className="text-emerald-700 font-black">₹7,420 / Quintal ▲</span>
              </div>
              <div className="flex justify-between bg-white p-2.5 rounded-xl border border-amber-100 font-medium">
                <span className="text-stone-800 font-bold">Red Gram (కందులు)</span>
                <span className="text-emerald-700 font-black">₹9,850 / Quintal ▲</span>
              </div>
              <div className="flex justify-between bg-white p-2.5 rounded-xl border border-amber-100 font-medium">
                <span className="text-stone-800 font-bold">Paddy (వరి)</span>
                <span className="text-stone-700 font-black">₹2,320 / Quintal •</span>
              </div>
            </div>
          </div>

          {/* Simple Village Advisory */}
          <div className="bg-blue-50/60 rounded-3xl p-5 border border-blue-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 text-blue-900 font-bold text-base mb-1">
                <span>🌤️</span>
                <h3>{lang === 'en' ? 'Weather & Pest Alert' : 'వాతావరణం & సలహా'}</h3>
              </div>
              <p className="text-xs sm:text-sm text-stone-700 mt-2 leading-relaxed">
                {lang === 'en'
                  ? 'Cloudy weather expected over the next 48 hours. Favorable conditions for pink bollworm in cotton fields. Recommended preventive neem oil spray.'
                  : 'రాబోయే 48 గంటల్లో మేఘావృత వాతావరణం. పత్తి పంటలో గులాబీ రంగు పురుగు నివారణకు వేపనూనె పిచికారీ చేయాలని సిఫార్సు.'}
              </p>
            </div>
            <div className="mt-3 pt-2 text-xs font-bold text-blue-800 flex items-center">
              <span>{lang === 'en' ? 'Issued by Vikarabad Agri University' : 'వికారాబాద్ వ్యవసాయ పరిశోధనా కేంద్రం'}</span>
            </div>
          </div>
        </div>
      </main>

      {/* 9. BOTTOM PRIMARY NAVIGATION (5 Core Destinations for Rural OS) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-[#E2E8DE] z-40 py-1.5 shadow-lg">
        <div className="max-w-md mx-auto grid grid-cols-5 px-2">
          {[
            { id: 'home', label: 'Home', labelTe: 'ముఖ్యం', icon: Wheat },
            { id: 'farm', label: 'Farm', labelTe: 'పొలం', icon: Sprout },
            { id: 'work', label: 'Work', labelTe: 'పని', icon: Users },
            { id: 'market', label: 'Market', labelTe: 'సంత', icon: Store },
            { id: 'money', label: 'Money', labelTe: 'డబ్బు', icon: Wallet },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as NavTab)}
                className={`flex flex-col items-center justify-center py-1.5 rounded-2xl transition ${
                  isActive
                    ? 'text-emerald-700 font-black bg-emerald-50'
                    : 'text-stone-500 font-semibold hover:text-stone-800'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-emerald-700 stroke-[2.5]' : 'stroke-[1.75]'}`} />
                <span className="text-[11px] mt-0.5 leading-none">
                  {lang === 'en' ? tab.label : tab.labelTe}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* 10. SIMPLE BOOKING MODAL */}
      {bookingModalOpen && selectedMachine && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white rounded-t-3xl sm:rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-stone-200 animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="font-black text-lg text-stone-900">
                  {lang === 'en' ? 'Confirm Tractor Booking' : 'ట్రాక్టర్ బుకింగ్ నిర్ధారణ'}
                </h3>
                <p className="text-xs text-stone-500">
                  {selectedMachine.name} • {selectedMachine.rate}
                </p>
              </div>
              <button
                onClick={() => {
                  setBookingModalOpen(false);
                  setBookingSuccess(false);
                }}
                className="p-2 rounded-full hover:bg-stone-100 text-stone-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {bookingSuccess ? (
              <div className="py-6 text-center space-y-3">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
                  ✓
                </div>
                <h4 className="text-xl font-black text-stone-900">
                  {lang === 'en' ? 'Booking Confirmed!' : 'బుకింగ్ విజయవంతమైంది!'}
                </h4>
                <p className="text-xs text-stone-600 max-w-xs mx-auto">
                  {lang === 'en'
                    ? `${selectedMachine.owner} has been notified and will arrive at your field tomorrow morning.`
                    : `${selectedMachine.owner} కి సమాచారం పంపబడింది. రేపు ఉదయం మీ చేను వద్దకు ట్రాక్టర్ వస్తుంది.`}
                </p>
                <button
                  onClick={() => {
                    setBookingModalOpen(false);
                    setBookingSuccess(false);
                  }}
                  className="mt-4 w-full py-3 bg-emerald-700 text-white font-bold rounded-2xl"
                >
                  {lang === 'en' ? 'Done' : 'సరే'}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 text-xs sm:text-sm space-y-2">
                  <div className="flex justify-between">
                    <span className="text-stone-500">{lang === 'en' ? 'Owner:' : 'యజమాని:'}</span>
                    <span className="font-bold text-stone-800">{selectedMachine.owner}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">{lang === 'en' ? 'Field Location:' : 'పొలం స్థలం:'}</span>
                    <span className="font-bold text-stone-800">Tangipalli Survey #142/B</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">{lang === 'en' ? 'Activity:' : 'పని రకం:'}</span>
                    <span className="font-bold text-emerald-800">Ploughing / Rotavator (3 Hours)</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t font-black text-stone-900 text-base">
                    <span>{lang === 'en' ? 'Est. Total Cost:' : 'అంచనా మొత్తం ఖర్చు:'}</span>
                    <span className="text-emerald-700">₹2,550</span>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={() => setBookingSuccess(true)}
                    className="flex-1 py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white font-black text-sm rounded-2xl shadow-md transition"
                  >
                    {lang === 'en' ? 'Confirm & Book Now' : 'ఇప్పుడే బుక్ చేయండి'}
                  </button>
                  <button
                    onClick={() => setBookingModalOpen(false)}
                    className="px-5 py-3.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-sm rounded-2xl transition"
                  >
                    {lang === 'en' ? 'Cancel' : 'రద్దు'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
