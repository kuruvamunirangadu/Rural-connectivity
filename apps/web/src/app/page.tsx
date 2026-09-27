'use client';

import React, { useState } from 'react';
import Link from 'next/link';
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
  Sprout,
  Check,
  X,
  Store,
  Send,
} from 'lucide-react';

export type RoleType = 'FARMER' | 'TRACTOR_OWNER' | 'CONTRACTOR' | 'SKILLED_WORKER' | 'SUPPLIER' | 'EQUIPMENT_OWNER';
export type NavTab = 'home' | 'farm' | 'work' | 'market' | 'money';

interface PersonaProfile {
  id: string;
  name: string;
  phone: string;
  village: string;
  mandal: string;
  district: string;
  activeRole: RoleType;
  roles: RoleType[];
}

const PERSONAS: Record<RoleType, PersonaProfile> = {
  FARMER: {
    id: 'usr-ravi-001',
    name: 'Ravi Kumar',
    phone: '+91 98765 43210',
    village: 'Tangipalli',
    mandal: 'Tandur',
    district: 'Vikarabad',
    activeRole: 'FARMER',
    roles: ['FARMER', 'TRACTOR_OWNER', 'CONTRACTOR'],
  },
  TRACTOR_OWNER: {
    id: 'usr-suresh-002',
    name: 'Suresh Reddy',
    phone: '+91 98481 12233',
    village: 'Tangipalli North',
    mandal: 'Tandur',
    district: 'Vikarabad',
    activeRole: 'TRACTOR_OWNER',
    roles: ['TRACTOR_OWNER', 'FARMER'],
  },
  CONTRACTOR: {
    id: 'usr-contractor-003',
    name: 'M. Anjaneyulu (Sri Sai Logistics)',
    phone: '+91 98482 99001',
    village: 'Tandur Town',
    mandal: 'Tandur',
    district: 'Vikarabad',
    activeRole: 'CONTRACTOR',
    roles: ['CONTRACTOR', 'FARMER'],
  },
  SKILLED_WORKER: {
    id: 'usr-laxman-004',
    name: 'Laxman Naik',
    phone: '+91 98483 44556',
    village: 'Kotbaspalli',
    mandal: 'Tandur',
    district: 'Vikarabad',
    activeRole: 'SKILLED_WORKER',
    roles: ['SKILLED_WORKER'],
  },
  SUPPLIER: {
    id: 'usr-supplier-005',
    name: 'M. Srinivas Reddy (Sri Venkateshwara Hub)',
    phone: '+91 98484 77889',
    village: 'Tandur Market Yard',
    mandal: 'Tandur',
    district: 'Vikarabad',
    activeRole: 'SUPPLIER',
    roles: ['SUPPLIER'],
  },
  EQUIPMENT_OWNER: {
    id: 'usr-equipment-006',
    name: 'K. Balaji (Balaji Agri-Tech)',
    phone: '+91 98485 11223',
    village: 'Malkapur',
    mandal: 'Tandur',
    district: 'Vikarabad',
    activeRole: 'EQUIPMENT_OWNER',
    roles: ['EQUIPMENT_OWNER'],
  },
};

const NEARBY_MACHINES = [
  {
    id: 'tr-001',
    ownerName: 'Suresh Reddy',
    ownerPhone: '+91 98481 12233',
    brand: 'Mahindra',
    model: 'Arjun 550 DI Pro (50 HP)',
    hp: 50,
    rating: 4.9,
    jobsCompleted: 142,
    attachments: ['Rotavator', 'Plough', 'Trailer'],
    distanceKm: 3.4,
    matchScore: 98,
    status: 'Available Today',
    ratePerHour: 850,
    fuelLevel: '88%',
  },
  {
    id: 'tr-002',
    ownerName: 'Ramesh Goud',
    ownerPhone: '+91 98482 23344',
    brand: 'John Deere',
    model: '5310 PowerTech (55 HP)',
    hp: 55,
    rating: 4.8,
    jobsCompleted: 98,
    attachments: ['Rotavator', 'Seed Drill', 'Disc Harrow'],
    distanceKm: 7.8,
    matchScore: 94,
    status: 'Available Tomorrow',
    ratePerHour: 950,
    fuelLevel: '92%',
  },
  {
    id: 'tr-003',
    ownerName: 'Venkat Rao',
    ownerPhone: '+91 98483 34455',
    brand: 'Swaraj',
    model: '744 FE Hydro (48 HP)',
    hp: 48,
    rating: 4.6,
    jobsCompleted: 64,
    attachments: ['Cultivator', 'Trailer', 'Plough'],
    distanceKm: 2.1,
    matchScore: 89,
    status: 'Available Today',
    ratePerHour: 800,
    fuelLevel: '65%',
  },
];

const NEARBY_SUPPLIERS = [
  {
    id: 'sup-a',
    shopName: 'Sri Venkateshwara Agri-Input Hub',
    ownerName: 'M. Srinivas Reddy',
    distanceKm: 2.5,
    stockStatus: 'In Stock (350 Bags Urea, 180 Bags DAP)',
    pricePerBag: 266.5,
    phone: '98484 77889',
  },
  {
    id: 'sup-b',
    shopName: 'Balaji Kisan Seva Center',
    ownerName: 'K. Balaji',
    distanceKm: 4.8,
    stockStatus: 'In Stock (Cotton Seeds Hybrid-6, Zinc 33%)',
    pricePerBag: 850.0,
    phone: '98485 11223',
  },
];

interface ActionItem {
  id: string;
  type: 'BOOKING' | 'WORKER' | 'INPUT' | 'PAYMENT';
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
  status: 'PENDING' | 'CONFIRMED';
}

export default function RuralConnectOSPage() {
  const [lang, setLang] = useState<'en' | 'te'>('en');
  const [activeRole, setActiveRole] = useState<RoleType>('FARMER');
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedMachine, setSelectedMachine] = useState<any>(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [voiceListening, setVoiceListening] = useState(false);

  const user = PERSONAS[activeRole];

  // Role-specific Sub-Tab States
  const [farmerTab, setFarmerTab] = useState<'OVERVIEW' | 'PLOTS' | 'PRICING' | 'LIFECYCLE' | 'SUPPLIES' | 'COMMS'>('OVERVIEW');
  const [tractorTab, setTractorTab] = useState<'FLEET' | 'AVAILABILITY' | 'DISPATCH' | 'FIELD_OPS' | 'EARNINGS'>('FLEET');
  const [contractorTab, setContractorTab] = useState<'PROJECTS' | 'RESOURCES' | 'ESCROW'>('PROJECTS');
  const [workerTab, setWorkerTab] = useState<'SKILLS' | 'AVAILABILITY' | 'JOB_OFFERS' | 'EARNINGS'>('JOB_OFFERS');
  const [supplierTab, setSupplierTab] = useState<'INVENTORY' | 'RFQS' | 'ORDERS'>('INVENTORY');
  const [equipmentTab, setEquipmentTab] = useState<'EQUIPMENT' | 'RENTALS' | 'EARNINGS'>('EQUIPMENT');

  // Today's Action Center items
  const [actionItems, setActionItems] = useState<ActionItem[]>([
    {
      id: 'act-1',
      type: 'BOOKING',
      title: 'Tractor Booking Confirmation',
      titleTe: 'ట్రాక్టర్ బుకింగ్ నిర్ధారణ',
      subtitle: 'Mahindra 550 DI arrives at 9:00 AM for Cotton Spraying',
      subtitleTe: 'మహీంద్రా 550 DI ఉదయం 9:00 గంటలకు మందు పిచికారీకి వస్తుంది',
      time: '9:00 AM Today',
      priority: 'HIGH',
      actionLabel: 'Confirm & Track',
      actionLabelTe: 'నిర్ధారించండి & ట్రాక్ చేయండి',
      icon: Tractor,
      color: 'bg-emerald-700',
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
      color: 'bg-emerald-800',
      status: 'CONFIRMED',
    },
  ]);

  // Farmer Specific States
  const [farmerPlots, setFarmerPlots] = useState([
    { id: 'plot-1', name: 'Alpha Sector (North Field)', acres: 5.0, crop: 'Cotton Hybrid-6', soilMoisture: '28% Optimal', status: 'Ready for Spraying', village: 'Tangipalli' },
    { id: 'plot-2', name: 'Canal Basin Plot #2', acres: 3.5, crop: 'Paddy BPT-5204', soilMoisture: '34% High', status: 'Irrigated', village: 'Tangipalli' },
  ]);
  const [showAddPlot, setShowAddPlot] = useState(false);
  const [newPlotName, setNewPlotName] = useState('');
  const [newPlotAcres, setNewPlotAcres] = useState('4.0');
  const [newPlotCrop, setNewPlotCrop] = useState('Cotton Hybrid-6');

  // Pricing Calculator States (Farmer)
  const [calcWork, setCalcWork] = useState<'rotavator' | 'ploughing' | 'leveling' | 'seeding'>('rotavator');
  const [calcAcres, setCalcAcres] = useState(5);
  const [calcAttachment, setCalcAttachment] = useState('rotavator');
  const [calcDistance, setCalcDistance] = useState(4);
  const [calcHours, setCalcHours] = useState(6);
  const [calcPeakSeason, setCalcPeakSeason] = useState(false);

  // Booking & Live Lifecycle States (Farmer & Tractor Owner)
  const [bookingStep, setBookingStep] = useState<
    'REQUESTED' | 'MATCHED' | 'DISPATCHED' | 'IN_FIELD' | 'WORK_COMPLETED' | 'ESCROW_RELEASED'
  >('DISPATCHED');
  const [harvestedAcreage] = useState(3.4);

  // Tractor Owner Specific States
  const [tractorAvailabilityRadius, setTractorAvailabilityRadius] = useState(15);
  const [minWorkAcres, setMinWorkAcres] = useState(2);
  const [isTractorAvailableToday, setIsTractorAvailableToday] = useState(true);
  const [tractorRequests, setTractorRequests] = useState([
    {
      id: 'wr-10001',
      farmer: 'Ravi Kumar',
      work: 'Rotavator Operation',
      area: '5.0 Acres',
      date: 'Today',
      time: '9:00 AM',
      location: 'Tangipalli (3.4 km)',
      offerPrice: '₹4,750',
      status: 'AWAITING_CONFIRMATION',
    },
    {
      id: 'wr-10002',
      farmer: 'G. Mallaiah',
      work: 'Deep Ploughing',
      area: '8.0 Acres',
      date: 'Tomorrow',
      time: '6:30 AM',
      location: 'Malkapur (6.2 km)',
      offerPrice: '₹7,200',
      status: 'AWAITING_CONFIRMATION',
    },
  ]);

  // Skilled Worker Specific States
  const [workerAvailableToday, setWorkerAvailableToday] = useState(true);
  const [workerDailyRate, setWorkerDailyRate] = useState(500);
  const [workerJobOffers, setWorkerJobOffers] = useState([
    { id: 'wo-01', farmer: 'Ravi Kumar', skill: 'Sprayer Operator', crop: 'Cotton', days: 2, wage: '₹550 / day', distance: '3.4 km', status: 'PENDING' },
    { id: 'wo-02', farmer: 'S. Narsimha', skill: 'Tractor Driver', crop: 'Paddy', days: 1, wage: '₹600 / day', distance: '5.1 km', status: 'PENDING' },
  ]);

  // Supplier Specific States
  const supplierInventory = [
    { id: 'inv-1', name: 'Neem Coated Urea (45kg Bag)', category: 'Fertilizer', stock: 350, unitPrice: 266.5, status: 'In Stock' },
    { id: 'inv-2', name: 'DAP 18:46:0 (50kg Bag)', category: 'Fertilizer', stock: 180, unitPrice: 1350.0, status: 'In Stock' },
    { id: 'inv-3', name: 'Cotton Hybrid-6 Seeds (450g)', category: 'Seeds', stock: 95, unitPrice: 850.0, status: 'Low Stock' },
    { id: 'inv-4', name: 'Zinc Sulphate 33% (1kg)', category: 'Micronutrient', stock: 120, unitPrice: 140.0, status: 'In Stock' },
  ];

  // Equipment Owner Specific States
  const equipmentList = [
    { id: 'eq-1', name: 'Aspee HTP-35 Power Sprayer', type: 'Sprayer', capacity: '35 LPM Discharge (5.5 HP)', ratePerAcre: 350, ratePerDay: 1200, available: true },
    { id: 'eq-2', name: 'Kirloskar 7.5 HP High-Volume Pump', type: 'Water Pump', capacity: '1200 LPM Flow', ratePerAcre: 450, ratePerDay: 1500, available: true },
    { id: 'eq-3', name: 'Neptune 16L Battery Knapsack', type: 'Sprayer', capacity: '16 Litres (12V Battery)', ratePerAcre: 150, ratePerDay: 400, available: true },
  ];

  // Comms
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { id: 1, sender: 'SYSTEM', text: 'Tractor Booking #BK-9024 confirmed for Tangipalli field.', time: '07:00 AM' },
    { id: 2, sender: 'Suresh Reddy (Tractor Owner)', text: 'Namaskaram, Mahindra 550 DI is fueled and heading to your field.', time: '07:02 AM' },
    { id: 3, sender: 'Ravi Kumar (Farmer)', text: 'Please enter via the North Canal gate. Field is ready.', time: '07:05 AM' },
  ]);

  // Pricing calculation
  const baseRate = calcWork === 'rotavator' ? 850 : calcWork === 'ploughing' ? 900 : calcWork === 'leveling' ? 1100 : 750;
  const baseCharge = baseRate * calcAcres;
  const attachmentRate = calcAttachment === 'rotavator' ? 300 : calcAttachment === 'plough' ? 200 : 250;
  const attachmentCharge = attachmentRate * calcAcres;
  const mobKm = Math.max(0, calcDistance - 3);
  const mobCharge = mobKm * 30;
  const overtimeHours = Math.max(0, calcHours - calcAcres * 1.2);
  const overtimeCharge = overtimeHours * 400;
  const seasonMultiplier = calcPeakSeason ? 1.1 : 1.0;
  const totalCalculatedPrice = Math.round((baseCharge + attachmentCharge + mobCharge + overtimeCharge) * seasonMultiplier);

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

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    setChatMessages([
      ...chatMessages,
      {
        id: Date.now(),
        sender: `${user.name} (${activeRole.replace('_', ' ')})`,
        text: chatInput,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setChatInput('');
  };

  const handleAddPlotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlotName) return;
    setFarmerPlots([
      ...farmerPlots,
      {
        id: `plot-${Date.now()}`,
        name: newPlotName,
        acres: Number(newPlotAcres),
        crop: newPlotCrop,
        soilMoisture: '27% Optimal',
        status: 'Surveyed & Ready',
        village: user.village,
      },
    ]);
    setNewPlotName('');
    setShowAddPlot(false);
  };

  const handleAcceptJobOffer = (id: string) => {
    setWorkerJobOffers((prev) => prev.map((j) => (j.id === id ? { ...j, status: 'ACCEPTED' } : j)));
  };

  const handleAcceptTractorRequest = (id: string) => {
    setTractorRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status: 'CONFIRMED_DISPATCH' } : r)));
  };

  return (
    <div className="min-h-screen bg-[#F7F9F5] text-stone-800 pb-28">
      {/* 1. TOP PEACEFUL VILLAGE HEADER */}
      <header className="bg-white border-b border-[#E2E8DE] sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between">
          {/* Logo & Village Identity */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-700 text-white flex items-center justify-center shadow-md font-bold text-xl">
              🌾
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-black text-lg text-emerald-950 tracking-tight">
                  RuralConnect
                </span>
                <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                  గ్రామ సేవ
                </span>
              </div>
              <div className="flex items-center text-xs text-stone-500 font-medium">
                <MapPin className="w-3.5 h-3.5 text-emerald-600 mr-1 inline" />
                {user.village}, {user.mandal} • 👤 {user.name}
              </div>
            </div>
          </div>

          {/* Quick Sub-portal Links */}
          <div className="hidden lg:flex items-center space-x-2 text-xs font-bold text-stone-600">
            <Link href="/farm-plans" className="px-2.5 py-1 rounded-lg hover:bg-stone-100 hover:text-emerald-700 transition">🌾 Farm Plans</Link>
            <Link href="/marketplace" className="px-2.5 py-1 rounded-lg hover:bg-stone-100 hover:text-emerald-700 transition">🏪 Marketplace</Link>
            <Link href="/workforce" className="px-2.5 py-1 rounded-lg hover:bg-stone-100 hover:text-emerald-700 transition">👷 Workforce</Link>
            <Link href="/assets" className="px-2.5 py-1 rounded-lg hover:bg-stone-100 hover:text-emerald-700 transition">🚜 Machinery</Link>
            <Link href="/commerce" className="px-2.5 py-1 rounded-lg hover:bg-stone-100 hover:text-emerald-700 transition">📦 Inputs</Link>
            <Link href="/organization" className="px-2.5 py-1 rounded-lg hover:bg-stone-100 hover:text-emerald-700 transition">🏛️ FPO / Govt</Link>
          </div>

          {/* Weather, Language & Emergency Call */}
          <div className="flex items-center space-x-2">
            <div className="hidden sm:flex items-center space-x-1.5 bg-amber-50 border border-amber-200 text-amber-900 px-3 py-1.5 rounded-full text-xs font-semibold">
              <Sun className="w-4 h-4 text-amber-500" />
              <span>29°C Sunny • 🌤️ Good for Spraying</span>
            </div>

            <button
              onClick={() => setLang(lang === 'en' ? 'te' : 'en')}
              className="px-3 py-1.5 rounded-xl border border-stone-300 text-xs font-bold text-stone-700 bg-stone-50 hover:bg-stone-100 transition shadow-sm"
            >
              {lang === 'en' ? '🇮🇳 తెలుగు' : '🇬🇧 English'}
            </button>

            <a
              href="tel:1800123456"
              className="p-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition border border-emerald-200"
              title="Kisan Helpline"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 2. PERSONA SELECTOR BAR */}
        <div className="bg-[#F0F4EC] border-t border-[#E2E8DE] px-4 py-2">
          <div className="max-w-7xl mx-auto flex items-center justify-between overflow-x-auto no-scrollbar space-x-2">
            <span className="text-xs font-bold text-stone-600 uppercase tracking-wider whitespace-nowrap mr-1">
              {lang === 'en' ? 'Active Persona:' : 'ప్రస్తుత పాత్ర:'}
            </span>
            <div className="flex space-x-2">
              {[
                { id: 'FARMER', label: '👨‍🌾 Farmer', labelTe: '👨‍🌾 రైతు' },
                { id: 'TRACTOR_OWNER', label: '🚜 Tractor Owner', labelTe: '🚜 ట్రాక్టర్ యజమాని' },
                { id: 'CONTRACTOR', label: '🏗️ Contractor', labelTe: '🏗️ కాంట్రాక్టర్' },
                { id: 'SKILLED_WORKER', label: '👷 Worker / Operator', labelTe: '👷 వ్యవసాయ కూలీ' },
                { id: 'SUPPLIER', label: '🏪 Agri Shop', labelTe: '🏪 ఎరువుల దుకాణం' },
                { id: 'EQUIPMENT_OWNER', label: '⚙️ Sprayers & Pumps', labelTe: '⚙️ స్ప్రేయర్లు & మోటార్లు' },
              ].map((role) => (
                <button
                  key={role.id}
                  onClick={() => setActiveRole(role.id as RoleType)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap shadow-sm ${
                    activeRole === role.id
                      ? 'bg-emerald-700 text-white shadow-emerald-700/20 scale-105'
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
      <main className="max-w-7xl mx-auto px-4 pt-4 space-y-6">
        {/* UNIFIED VOICE & SEARCH BAR */}
        <div className="bg-white rounded-3xl p-3 sm:p-4 border border-[#E2E8DE] shadow-sm">
          <div className="relative flex items-center">
            <Search className="w-5 h-5 text-stone-400 absolute left-3.5 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'en'
                  ? 'Search tractor, worker, seeds, fertilizer, power sprayer, pump repair...'
                  : 'ట్రాక్టర్, కూలీలు, విత్తనాలు, ఎరువులు, స్ప్రేయర్, మోటార్ రిపేర్ వెతకండి...'
              }
              className="w-full pl-11 pr-24 py-3 bg-[#F9FBF7] rounded-2xl border border-stone-200 text-stone-800 placeholder-stone-400 text-sm sm:text-base font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
            />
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

          <div className="flex items-center space-x-2 mt-3 overflow-x-auto no-scrollbar text-xs font-semibold">
            <span className="text-stone-400 whitespace-nowrap">
              {lang === 'en' ? 'Quick Suggestions:' : 'త్వరిత శోధన:'}
            </span>
            {[
              { en: '🚜 Rent 50HP Tractor', te: '🚜 50HP ట్రాక్టర్ అద్దె' },
              { en: '👷 5 Weeding Workers', te: '👷 5 గురు కలుపు కూలీలు' },
              { en: '🌾 Urea & DAP Bags', te: '🌾 యూరియా & డీఏపీ' },
              { en: '⚙️ Power Sprayer 35 LPM', te: '⚙️ పవర్ స్ప్రేయర్' },
              { en: '💧 Borewell Pump', te: '💧 బోరు మోటార్' },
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

        {/* 4. TODAY'S ACTION CENTER */}
        {activeTab === 'home' && (
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                <h2 className="text-lg sm:text-xl font-black text-stone-900 tracking-tight">
                  {lang === 'en' ? 'Today’s Priorities & Action Center' : 'ఈరోజు చేయవలసిన ముఖ్యమైన పనులు'}
                </h2>
              </div>
              <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-1 rounded-full">
                {actionItems.filter((a) => a.status === 'PENDING').length}{' '}
                {lang === 'en' ? 'Pending Actions' : 'మిగిలి ఉన్నవి'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {actionItems.map((item) => {
                const IconComponent = item.icon;
                const isConfirmed = item.status === 'CONFIRMED';
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl p-4 border transition duration-200 shadow-sm flex flex-col justify-between ${
                      isConfirmed
                        ? 'bg-stone-50 border-stone-200 opacity-80'
                        : 'bg-white border-emerald-200 hover:border-emerald-400 hover:shadow-md'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between">
                        <div
                          className={`w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-sm flex-shrink-0 ${item.color}`}
                        >
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-stone-100 text-stone-700">
                          {item.time}
                        </span>
                      </div>
                      <h3 className="font-bold text-stone-900 text-sm mt-2">
                        {lang === 'en' ? item.title : item.titleTe}
                      </h3>
                      <p className="text-xs text-stone-600 mt-1 leading-snug">
                        {lang === 'en' ? item.subtitle : item.subtitleTe}
                      </p>
                    </div>

                    <div className="mt-3 pt-3 border-t border-stone-100 flex items-center justify-between">
                      <button
                        onClick={() => toggleActionStatus(item.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1 transition ${
                          isConfirmed
                            ? 'bg-stone-200 text-stone-600'
                            : 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm'
                        }`}
                      >
                        {isConfirmed ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-700" />
                            <span>{lang === 'en' ? 'Done' : 'పూర్తయింది'}</span>
                          </>
                        ) : (
                          <>
                            <span>{lang === 'en' ? item.actionLabel : item.actionLabelTe}</span>
                            <ArrowRight className="w-3 h-3 ml-0.5" />
                          </>
                        )}
                      </button>

                      <button
                        onClick={() => toggleActionStatus(item.id)}
                        className="text-[11px] text-stone-400 hover:text-stone-600 font-semibold"
                      >
                        {isConfirmed ? 'Undo' : 'Dismiss'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* 5. ROLE-SPECIFIC DETAILED WORKSPACE */}

        {/* ====== 5A. FARMER WORKSPACE ====== */}
        {activeRole === 'FARMER' && (
          <section className="space-y-4">
            {/* Sub Tabs */}
            <div className="flex items-center space-x-2 border-b border-stone-200 pb-2 overflow-x-auto no-scrollbar text-xs font-bold">
              {[
                { id: 'OVERVIEW', label: '🌾 Farm Summary', labelTe: '🌾 పొలం వివరాలు' },
                { id: 'PLOTS', label: '🗺️ Plots Manager', labelTe: '🗺️ కమతాల నిర్వహణ' },
                { id: 'PRICING', label: '💰 Pricing Calculator', labelTe: '💰 అద్దె లెక్కింపు' },
                { id: 'LIFECYCLE', label: '🚜 Live Work Pipeline', labelTe: '🚜 లైవ్ పని ట్రాకింగ్' },
                { id: 'SUPPLIES', label: '📦 Agri Inputs & RFQ', labelTe: '📦 ఎరువులు & విత్తనాలు' },
                { id: 'COMMS', label: '💬 Village Chat & Comms', labelTe: '💬 సంభాషణలు' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setFarmerTab(t.id as any)}
                  className={`px-3 py-1.5 rounded-xl transition whitespace-nowrap ${
                    farmerTab === t.id
                      ? 'bg-emerald-800 text-white shadow-sm'
                      : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50'
                  }`}
                >
                  {lang === 'en' ? t.label : t.labelTe}
                </button>
              ))}
            </div>

            {/* Farmer Overview */}
            {farmerTab === 'OVERVIEW' && (
              <div className="space-y-4">
                <div className="bg-gradient-to-br from-emerald-800 to-green-900 text-white rounded-3xl p-5 sm:p-6 shadow-md">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="bg-emerald-700/80 text-emerald-100 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                          Digital Farm Record
                        </span>
                        <span className="bg-emerald-400 text-emerald-950 px-2.5 py-0.5 rounded-full text-xs font-bold">
                          🟢 On Track
                        </span>
                      </div>
                      <h2 className="text-xl sm:text-2xl font-black mt-2">
                        Ravi Kumar’s Cotton Field (5.2 Acres)
                      </h2>
                      <p className="text-xs sm:text-sm text-emerald-100 mt-1">
                        📍 Tangipalli Survey #142/B • Stage: Pre-Flowering • Sowing: 42 days ago
                      </p>
                    </div>

                    <div className="flex items-center space-x-3 bg-emerald-950/40 p-3 rounded-2xl border border-emerald-600/40">
                      <div className="text-right">
                        <div className="text-xs text-emerald-200">Season Spending</div>
                        <div className="text-lg font-black text-amber-300">₹18,400</div>
                      </div>
                      <div className="h-8 w-px bg-emerald-700" />
                      <div className="text-right">
                        <div className="text-xs text-emerald-200">Est. Yield</div>
                        <div className="text-lg font-black text-white">45 Quintals</div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-emerald-700/60">
                    <div className="flex justify-between text-xs font-semibold mb-2 text-emerald-100">
                      <span>1. Land Prep ✓</span>
                      <span>2. Sowing ✓</span>
                      <span className="text-amber-300 font-bold">3. Spraying (Today 9:00 AM) →</span>
                      <span>4. Harvest (Nov)</span>
                    </div>
                    <div className="w-full bg-emerald-950 rounded-full h-2.5 overflow-hidden">
                      <div className="bg-amber-400 h-2.5 rounded-full" style={{ width: '65%' }} />
                    </div>
                  </div>
                </div>

                {/* Nearby Machinery Grid */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-black text-lg text-stone-900">
                        🚜 Available Tractors & Harvesters
                      </h3>
                      <p className="text-xs text-stone-500">Fixed rate per hour with verified local owners</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                    {NEARBY_MACHINES.map((machine) => (
                      <div
                        key={machine.id}
                        className="bg-white rounded-2xl p-4 border border-[#E2E8DE] shadow-sm hover:border-emerald-300 hover:shadow-md transition flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-bold text-stone-900 text-base">{machine.model}</h4>
                              <p className="text-xs text-stone-600 mt-0.5 font-medium">👤 {machine.ownerName}</p>
                            </div>
                            <span className="text-xs bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold px-2 py-0.5 rounded-lg whitespace-nowrap">
                              {machine.status}
                            </span>
                          </div>

                          <div className="mt-3 bg-stone-50 p-2.5 rounded-xl text-xs space-y-1">
                            <div className="flex justify-between text-stone-700">
                              <span>Distance:</span>
                              <span className="font-bold text-emerald-800">{machine.distanceKm} km</span>
                            </div>
                            <div className="flex justify-between text-stone-700">
                              <span>Rate:</span>
                              <span className="font-black text-stone-900 text-sm">₹{machine.ratePerHour} / hr</span>
                            </div>
                            <div className="flex justify-between text-stone-500">
                              <span>Attachments:</span>
                              <span className="font-medium text-stone-700 truncate max-w-[140px]">{machine.attachments.join(', ')}</span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-stone-100 flex items-center space-x-2">
                          <button
                            onClick={() => {
                              setSelectedMachine(machine);
                              setBookingModalOpen(true);
                            }}
                            className="flex-1 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs sm:text-sm rounded-xl shadow-sm transition"
                          >
                            Book Tractor
                          </button>
                          <a
                            href={`tel:${machine.ownerPhone}`}
                            className="p-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl transition border border-stone-200"
                          >
                            <Phone className="w-4 h-4" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Farmer Plots */}
            {farmerTab === 'PLOTS' && (
              <div className="bg-white rounded-3xl p-5 border border-[#E2E8DE] space-y-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-black text-lg text-stone-900">Farm Plots & Land Boundaries</h3>
                    <p className="text-xs text-stone-500">Manage your survey boundaries, soil tests, and crop allocations</p>
                  </div>
                  <button
                    onClick={() => setShowAddPlot(!showAddPlot)}
                    className="px-3.5 py-1.5 bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm hover:bg-emerald-800 transition"
                  >
                    + Add New Plot
                  </button>
                </div>

                {showAddPlot && (
                  <form onSubmit={handleAddPlotSubmit} className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-3">
                    <h4 className="font-bold text-sm text-stone-900">Register New Farm Plot</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="text-xs font-semibold text-stone-600 block mb-1">Plot Name / Survey No</label>
                        <input
                          type="text"
                          required
                          value={newPlotName}
                          onChange={(e) => setNewPlotName(e.target.value)}
                          placeholder="e.g. South Canal Field #12"
                          className="w-full p-2 bg-white border border-stone-300 rounded-xl text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-stone-600 block mb-1">Area (Acres)</label>
                        <input
                          type="number"
                          step="0.1"
                          required
                          value={newPlotAcres}
                          onChange={(e) => setNewPlotAcres(e.target.value)}
                          className="w-full p-2 bg-white border border-stone-300 rounded-xl text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-stone-600 block mb-1">Crop</label>
                        <input
                          type="text"
                          required
                          value={newPlotCrop}
                          onChange={(e) => setNewPlotCrop(e.target.value)}
                          className="w-full p-2 bg-white border border-stone-300 rounded-xl text-xs"
                        />
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button type="submit" className="px-4 py-1.5 bg-emerald-700 text-white font-bold text-xs rounded-xl">Save Plot</button>
                      <button type="button" onClick={() => setShowAddPlot(false)} className="px-4 py-1.5 bg-stone-200 text-stone-700 font-bold text-xs rounded-xl">Cancel</button>
                    </div>
                  </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {farmerPlots.map((plot) => (
                    <div key={plot.id} className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                      <div className="flex justify-between">
                        <h4 className="font-bold text-stone-900">{plot.name}</h4>
                        <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-lg">{plot.acres} Acres</span>
                      </div>
                      <div className="text-xs text-stone-600 space-y-1">
                        <div>🌾 Crop: <span className="font-semibold text-stone-800">{plot.crop}</span></div>
                        <div>💧 Moisture: <span className="font-semibold text-stone-800">{plot.soilMoisture}</span></div>
                        <div>📍 Village: <span className="font-semibold text-stone-800">{plot.village}</span></div>
                        <div>Status: <span className="font-bold text-emerald-700">{plot.status}</span></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Farmer Pricing Calculator */}
            {farmerTab === 'PRICING' && (
              <div className="bg-white rounded-3xl p-5 border border-[#E2E8DE] shadow-sm space-y-4">
                <div>
                  <h3 className="font-black text-lg text-stone-900">Transparent Rental & Operations Calculator</h3>
                  <p className="text-xs text-stone-500">Calculate upfront costs before booking machinery or workers</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3 bg-stone-50 p-4 rounded-2xl border border-stone-200 text-xs">
                    <div>
                      <label className="font-bold text-stone-700 block mb-1">Work Type</label>
                      <select
                        value={calcWork}
                        onChange={(e) => setCalcWork(e.target.value as any)}
                        className="w-full p-2 bg-white border border-stone-300 rounded-xl"
                      >
                        <option value="rotavator">Rotavator (₹850/hr base)</option>
                        <option value="ploughing">Deep Ploughing (₹900/hr base)</option>
                        <option value="leveling">Laser Land Leveling (₹1100/hr base)</option>
                        <option value="seeding">Seed Drill Planting (₹750/hr base)</option>
                      </select>
                    </div>

                    <div>
                      <label className="font-bold text-stone-700 block mb-1">Field Area: {calcAcres} Acres</label>
                      <input
                        type="range"
                        min="1"
                        max="25"
                        value={calcAcres}
                        onChange={(e) => setCalcAcres(Number(e.target.value))}
                        className="w-full accent-emerald-700"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-stone-700 block mb-1">Distance to Field: {calcDistance} km</label>
                      <input
                        type="range"
                        min="1"
                        max="20"
                        value={calcDistance}
                        onChange={(e) => setCalcDistance(Number(e.target.value))}
                        className="w-full accent-emerald-700"
                      />
                    </div>

                    <div>
                      <label className="font-bold text-stone-700 block mb-1">Attachment / Implement</label>
                      <select
                        value={calcAttachment}
                        onChange={(e) => setCalcAttachment(e.target.value)}
                        className="w-full p-2 bg-white border border-stone-300 rounded-xl"
                      >
                        <option value="rotavator">Rotavator (+₹300/acre)</option>
                        <option value="plough">Heavy MB Plough (+₹200/acre)</option>
                        <option value="trailer">Trailer & Hauler (+₹250/acre)</option>
                      </select>
                    </div>

                    <div>
                      <label className="font-bold text-stone-700 block mb-1">Estimated Hours: {calcHours} Hours</label>
                      <input
                        type="range"
                        min="2"
                        max="24"
                        value={calcHours}
                        onChange={(e) => setCalcHours(Number(e.target.value))}
                        className="w-full accent-emerald-700"
                      />
                    </div>

                    <div className="flex items-center space-x-2 pt-2">
                      <input
                        type="checkbox"
                        id="peak"
                        checked={calcPeakSeason}
                        onChange={(e) => setCalcPeakSeason(e.target.checked)}
                        className="accent-emerald-700"
                      />
                      <label htmlFor="peak" className="font-bold text-stone-700">Peak Harvest/Sowing Season (+10% demand)</label>
                    </div>
                  </div>

                  {/* Pricing Output */}
                  <div className="bg-emerald-50 border border-emerald-200 p-5 rounded-2xl flex flex-col justify-between">
                    <div>
                      <h4 className="font-black text-emerald-950 text-base mb-3">Estimated Cost Breakdown</h4>
                      <div className="space-y-2 text-xs text-stone-700">
                        <div className="flex justify-between">
                          <span>Base Machine Rate ({calcAcres} Acres):</span>
                          <span className="font-bold">₹{baseCharge}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Attachment & Tooling:</span>
                          <span className="font-bold">₹{attachmentCharge}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Mobilization Fuel ({calcDistance} km):</span>
                          <span className="font-bold">₹{mobCharge}</span>
                        </div>
                        {calcPeakSeason && (
                          <div className="flex justify-between text-amber-800 font-semibold">
                            <span>Peak Season Adjustment:</span>
                            <span>+10%</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-emerald-200 mt-4">
                      <div className="flex justify-between items-end">
                        <div>
                          <div className="text-xs text-stone-500 font-semibold">Total Estimated Price</div>
                          <div className="text-2xl font-black text-emerald-900">₹{totalCalculatedPrice}</div>
                        </div>
                        <button
                          onClick={() => {
                            setSelectedMachine(NEARBY_MACHINES[0]);
                            setBookingModalOpen(true);
                          }}
                          className="px-4 py-2 bg-emerald-700 text-white font-bold text-xs rounded-xl hover:bg-emerald-800 shadow-sm"
                        >
                          Book at this Rate
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Live Lifecycle Pipeline */}
            {farmerTab === 'LIFECYCLE' && (
              <div className="bg-white rounded-3xl p-5 border border-[#E2E8DE] shadow-sm space-y-4">
                <div>
                  <h3 className="font-black text-lg text-stone-900">Active Work Execution Pipeline</h3>
                  <p className="text-xs text-stone-500">Live operational status from dispatch to completion and escrow settlement</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-center text-xs font-bold">
                  {[
                    { id: 'REQUESTED', label: '1. Requested' },
                    { id: 'MATCHED', label: '2. Matched' },
                    { id: 'DISPATCHED', label: '3. Dispatched' },
                    { id: 'IN_FIELD', label: '4. In Field' },
                    { id: 'WORK_COMPLETED', label: '5. Completed' },
                    { id: 'ESCROW_RELEASED', label: '6. Paid' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setBookingStep(s.id as any)}
                      className={`p-2.5 rounded-xl border transition ${
                        bookingStep === s.id
                          ? 'bg-emerald-700 text-white border-emerald-700 font-black shadow-sm'
                          : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-bold text-sm text-stone-900">Mahindra Arjun 550 DI • Booking #BK-9024</div>
                      <div className="text-xs text-stone-500">Operator: Suresh Reddy • Field: Tangipalli North Sector</div>
                    </div>
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-800 font-black text-xs rounded-full">
                      Step: {bookingStep}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs bg-white p-3 rounded-xl border border-stone-200">
                    <div>
                      <span className="text-stone-500 block">Current Acreage:</span>
                      <span className="font-bold text-stone-900">{harvestedAcreage} / 5.0 Acres</span>
                    </div>
                    <div>
                      <span className="text-stone-500 block">Telemetry Status:</span>
                      <span className="font-bold text-emerald-700">🟢 Engine Active (1,850 RPM)</span>
                    </div>
                    <div>
                      <span className="text-stone-500 block">Escrow Amount:</span>
                      <span className="font-bold text-amber-700">₹4,750 (Held Secure)</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Supplies & RFQ */}
            {farmerTab === 'SUPPLIES' && (
              <div className="bg-white rounded-3xl p-5 border border-[#E2E8DE] shadow-sm space-y-4">
                <div>
                  <h3 className="font-black text-lg text-stone-900">Agri-Input Supplies & Local Stores</h3>
                  <p className="text-xs text-stone-500">Verified fertilizer, seed, and nutrient stock available in your mandal</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {NEARBY_SUPPLIERS.map((s) => (
                    <div key={s.id} className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                      <div className="flex justify-between">
                        <h4 className="font-bold text-stone-900">{s.shopName}</h4>
                        <span className="text-xs bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-lg">{s.distanceKm} km</span>
                      </div>
                      <p className="text-xs text-stone-600">{s.stockStatus}</p>
                      <div className="pt-2 flex justify-between items-center border-t border-stone-200">
                        <a href={`tel:${s.phone}`} className="text-xs font-bold text-emerald-700 flex items-center">
                          <Phone className="w-3.5 h-3.5 mr-1" /> Call Store
                        </a>
                        <button className="px-3 py-1 bg-emerald-700 text-white font-bold text-xs rounded-xl">
                          Reserve Bag
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Village Chat & Comms */}
            {farmerTab === 'COMMS' && (
              <div className="bg-white rounded-3xl p-5 border border-[#E2E8DE] shadow-sm space-y-4">
                <div>
                  <h3 className="font-black text-lg text-stone-900">Direct Village Communication</h3>
                  <p className="text-xs text-stone-500">Instant coordination with tractor owners, workers, and input suppliers</p>
                </div>

                <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 h-64 overflow-y-auto space-y-3">
                  {chatMessages.map((m) => (
                    <div key={m.id} className="p-2.5 bg-white rounded-xl border border-stone-200 text-xs shadow-sm">
                      <div className="flex justify-between font-bold text-stone-800">
                        <span>{m.sender}</span>
                        <span className="text-stone-400 text-[10px]">{m.time}</span>
                      </div>
                      <p className="text-stone-600 mt-1">{m.text}</p>
                    </div>
                  ))}
                </div>

                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Type message or instruction..."
                    className="flex-1 p-2.5 bg-stone-50 rounded-xl border border-stone-300 text-xs"
                  />
                  <button
                    onClick={handleSendMessage}
                    className="px-4 py-2.5 bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm flex items-center space-x-1"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send</span>
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {/* ====== 5B. TRACTOR OWNER WORKSPACE ====== */}
        {activeRole === 'TRACTOR_OWNER' && (
          <section className="bg-white rounded-3xl p-5 border border-[#E2E8DE] shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="font-black text-lg text-stone-900">🚜 Tractor Owner Fleet & Job Dispatch</h3>
                <p className="text-xs text-stone-500">Manage your machine bookings, service radius, and daily earnings</p>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-bold text-stone-600">Available Today:</span>
                <button
                  onClick={() => setIsTractorAvailableToday(!isTractorAvailableToday)}
                  className={`px-3 py-1 rounded-full text-xs font-black transition ${
                    isTractorAvailableToday ? 'bg-emerald-600 text-white' : 'bg-stone-300 text-stone-700'
                  }`}
                >
                  {isTractorAvailableToday ? '🟢 ON' : '⚪ OFF'}
                </button>
              </div>
            </div>

            {/* Tractor Owner Tabs */}
            <div className="flex space-x-2 border-b pb-2 text-xs font-bold">
              {['FLEET', 'DISPATCH', 'EARNINGS'].map((t) => (
                <button
                  key={t}
                  onClick={() => setTractorTab(t as any)}
                  className={`px-3 py-1.5 rounded-xl ${
                    tractorTab === t ? 'bg-emerald-800 text-white' : 'bg-stone-100 text-stone-700'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {tractorTab === 'FLEET' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-2">
                  <h4 className="font-bold text-stone-900">Mahindra Arjun 550 DI (TS-07-EA-4122)</h4>
                  <div className="text-xs text-stone-600 space-y-1">
                    <div>HP: <span className="font-bold text-stone-800">50 HP</span></div>
                    <div>Fuel Level: <span className="font-bold text-emerald-700">88% (Full Tank)</span></div>
                    <div>Rate: <span className="font-bold text-stone-800">₹850 / Hour</span></div>
                    <div>Completed Jobs: <span className="font-bold text-stone-800">142 Jobs (Rating: 4.9 ★)</span></div>
                  </div>
                </div>

                <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-2xl space-y-2">
                  <h4 className="font-bold text-emerald-950">Service Area Configuration</h4>
                  <div className="text-xs space-y-2">
                    <div>
                      <label className="block text-stone-600 font-semibold mb-1">Max Travel Distance: {tractorAvailabilityRadius} km</label>
                      <input
                        type="range"
                        min="5"
                        max="30"
                        value={tractorAvailabilityRadius}
                        onChange={(e) => setTractorAvailabilityRadius(Number(e.target.value))}
                        className="w-full accent-emerald-700"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-600 font-semibold mb-1">Minimum Job Area: {minWorkAcres} Acres</label>
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={minWorkAcres}
                        onChange={(e) => setMinWorkAcres(Number(e.target.value))}
                        className="w-full accent-emerald-700"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {tractorTab === 'DISPATCH' && (
              <div className="space-y-3">
                <h4 className="font-bold text-sm text-stone-900">Incoming Farmer Booking Requests</h4>
                <div className="space-y-2">
                  {tractorRequests.map((req) => (
                    <div key={req.id} className="p-3.5 bg-stone-50 rounded-2xl border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <div className="font-bold text-sm text-stone-900">{req.farmer} • {req.work}</div>
                        <div className="text-xs text-stone-500">📍 {req.location} • Area: {req.area} • Time: {req.date} at {req.time}</div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="font-black text-emerald-800 text-sm">{req.offerPrice}</span>
                        {req.status === 'CONFIRMED_DISPATCH' ? (
                          <span className="px-3 py-1 bg-emerald-100 text-emerald-800 font-bold text-xs rounded-xl">✓ Accepted</span>
                        ) : (
                          <button
                            onClick={() => handleAcceptTractorRequest(req.id)}
                            className="px-3.5 py-1.5 bg-emerald-700 text-white font-bold text-xs rounded-xl hover:bg-emerald-800"
                          >
                            Accept & Dispatch
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tractorTab === 'EARNINGS' && (
              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-3">
                <h4 className="font-bold text-sm text-stone-900">Earnings & Payout Ledger</h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="bg-white p-3 rounded-xl border border-stone-200">
                    <span className="text-stone-500">Today's Earnings</span>
                    <div className="text-lg font-black text-emerald-800 mt-1">₹4,250</div>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-stone-200">
                    <span className="text-stone-500">Weekly Total</span>
                    <div className="text-lg font-black text-emerald-800 mt-1">₹28,400</div>
                  </div>
                  <div className="bg-white p-3 rounded-xl border border-stone-200">
                    <span className="text-stone-500">Pending Escrow Release</span>
                    <div className="text-lg font-black text-amber-700 mt-1">₹4,750</div>
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {/* ====== 5C. CONTRACTOR WORKSPACE ====== */}
        {activeRole === 'CONTRACTOR' && (
          <section className="bg-white rounded-3xl p-5 border border-[#E2E8DE] shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="font-black text-lg text-stone-900">🏗️ Agriculture Contractor & Projects Hub</h3>
                <p className="text-xs text-stone-500">Multi-acre village land contracts, workforce crews, and machinery dispatch</p>
              </div>
              <div className="flex space-x-2 text-xs font-bold">
                {(['PROJECTS', 'RESOURCES', 'ESCROW'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setContractorTab(tab)}
                    className={`px-3 py-1.5 rounded-xl ${
                      contractorTab === tab ? 'bg-emerald-800 text-white' : 'bg-stone-100 text-stone-700'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                <div className="flex justify-between">
                  <h4 className="font-bold text-stone-900">Tangipalli Cluster Land Prep (45 Acres)</h4>
                  <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-lg">Active Contract</span>
                </div>
                <div className="text-xs text-stone-600 space-y-1">
                  <div>Assigned Machines: <span className="font-bold text-stone-800">3x 50HP Tractors, 2x Rotavators</span></div>
                  <div>Workers: <span className="font-bold text-stone-800">14 Skilled Labourers</span></div>
                  <div>Progress: <span className="font-bold text-emerald-700">32 / 45 Acres Completed</span></div>
                </div>
              </div>

              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 space-y-2">
                <h4 className="font-bold text-emerald-950">Contract Escrow & Milestones</h4>
                <div className="text-xs space-y-1 text-stone-700">
                  <div className="flex justify-between">
                    <span>Total Contract Value:</span>
                    <span className="font-bold">₹1,85,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Disbursed so far:</span>
                    <span className="font-bold text-emerald-800">₹1,20,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Final Milestone Escrow:</span>
                    <span className="font-bold text-amber-700">₹65,000</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ====== 5D. SKILLED WORKER WORKSPACE ====== */}
        {activeRole === 'SKILLED_WORKER' && (
          <section className="bg-white rounded-3xl p-5 border border-[#E2E8DE] shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="font-black text-lg text-stone-900">👷 Farm Worker & Operator Portal</h3>
                <p className="text-xs text-stone-500">Daily job offers, wage rates, and attendance logging</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1.5 text-xs font-bold text-stone-600">
                  <span>Wage:</span>
                  <input
                    type="number"
                    value={workerDailyRate}
                    onChange={(e) => setWorkerDailyRate(Number(e.target.value))}
                    className="w-16 p-1 bg-stone-50 border border-stone-300 rounded-lg text-xs font-bold text-emerald-800 text-center"
                  />
                  <span>/day</span>
                </div>
                <button
                  onClick={() => setWorkerAvailableToday(!workerAvailableToday)}
                  className={`px-3 py-1 rounded-full text-xs font-black transition ${
                    workerAvailableToday ? 'bg-emerald-600 text-white' : 'bg-stone-300 text-stone-700'
                  }`}
                >
                  {workerAvailableToday ? '🟢 Ready for Work' : '⚪ Resting'}
                </button>
              </div>
            </div>

            <div className="flex space-x-2 border-b pb-2 text-xs font-bold">
              {(['JOB_OFFERS', 'SKILLS', 'EARNINGS'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setWorkerTab(tab)}
                  className={`px-3 py-1.5 rounded-xl ${
                    workerTab === tab ? 'bg-emerald-800 text-white' : 'bg-stone-100 text-stone-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              <h4 className="font-bold text-sm text-stone-900">Incoming Job Offers from Local Farmers</h4>
              <div className="space-y-2">
                {workerJobOffers.map((j) => (
                  <div key={j.id} className="p-3.5 bg-stone-50 rounded-2xl border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="font-bold text-sm text-stone-900">{j.farmer} • {j.skill} ({j.crop})</div>
                      <div className="text-xs text-stone-500">📍 {j.distance} away • Duration: {j.days} Days • Wage: <span className="font-bold text-emerald-800">{j.wage}</span></div>
                    </div>
                    {j.status === 'ACCEPTED' ? (
                      <span className="px-3 py-1 bg-emerald-100 text-emerald-800 font-bold text-xs rounded-xl">✓ Job Accepted</span>
                    ) : (
                      <button
                        onClick={() => handleAcceptJobOffer(j.id)}
                        className="px-4 py-2 bg-emerald-700 text-white font-bold text-xs rounded-xl hover:bg-emerald-800 shadow-sm"
                      >
                        Accept Work
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ====== 5E. SUPPLIER WORKSPACE ====== */}
        {activeRole === 'SUPPLIER' && (
          <section className="bg-white rounded-3xl p-5 border border-[#E2E8DE] shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="font-black text-lg text-stone-900">🏪 Agri-Input Shop & Inventory Management</h3>
                <p className="text-xs text-stone-500">Track fertilizer allocations, seed batches, and farmer pickups</p>
              </div>
              <div className="flex space-x-2 text-xs font-bold">
                {(['INVENTORY', 'RFQS', 'ORDERS'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setSupplierTab(tab)}
                    className={`px-3 py-1.5 rounded-xl ${
                      supplierTab === tab ? 'bg-emerald-800 text-white' : 'bg-stone-100 text-stone-700'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {supplierInventory.map((item) => (
                <div key={item.id} className="p-3.5 bg-stone-50 rounded-2xl border border-stone-200 flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-stone-900 text-sm">{item.name}</h4>
                    <span className="text-xs text-stone-500">{item.category} • Price: ₹{item.unitPrice}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg">{item.stock} Bags</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ====== 5E. EQUIPMENT OWNER WORKSPACE ====== */}
        {activeRole === 'EQUIPMENT_OWNER' && (
          <section className="bg-white rounded-3xl p-5 border border-[#E2E8DE] shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="font-black text-lg text-stone-900">⚙️ Power Sprayers, Pumps & Tool Rentals</h3>
                <p className="text-xs text-stone-500">Rent high-capacity sprayers, borewell pumps, and harvesters per day or acre</p>
              </div>
              <div className="flex space-x-2 text-xs font-bold">
                {(['EQUIPMENT', 'RENTALS', 'EARNINGS'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setEquipmentTab(tab)}
                    className={`px-3 py-1.5 rounded-xl ${
                      equipmentTab === tab ? 'bg-emerald-800 text-white' : 'bg-stone-100 text-stone-700'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {equipmentList.map((eq) => (
                <div key={eq.id} className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-2">
                  <h4 className="font-bold text-stone-900">{eq.name}</h4>
                  <div className="text-xs text-stone-600 space-y-1">
                    <div>Capacity: <span className="font-semibold text-stone-800">{eq.capacity}</span></div>
                    <div>Rate / Acre: <span className="font-bold text-emerald-800">₹{eq.ratePerAcre}</span></div>
                    <div>Rate / Day: <span className="font-bold text-stone-900">₹{eq.ratePerDay}</span></div>
                  </div>
                  <button className="w-full mt-2 py-1.5 bg-emerald-700 text-white font-bold text-xs rounded-xl hover:bg-emerald-800">
                    Manage Equipment
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 6. MANDI RATES & ADVISORY */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-amber-50/70 rounded-3xl p-5 border border-amber-200 shadow-sm">
            <div className="flex items-center space-x-2 text-amber-900 font-bold text-base mb-2">
              <span>🌾</span>
              <h3>Today Mandi Rates (Tandur Market Yard)</h3>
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

          <div className="bg-blue-50/70 rounded-3xl p-5 border border-blue-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 text-blue-900 font-bold text-base mb-1">
                <span>🌤️</span>
                <h3>Weather Forecast & Pest Advisory</h3>
              </div>
              <p className="text-xs sm:text-sm text-stone-700 mt-2 leading-relaxed">
                Cloudy conditions expected over the next 48 hours. Favorable for pink bollworm prevention in cotton. Recommended organic neem oil spray in morning hours.
              </p>
            </div>
            <div className="mt-3 pt-2 text-xs font-bold text-blue-800">
              <span>Issued by Vikarabad Agri Science Center</span>
            </div>
          </div>
        </div>
      </main>

      {/* 7. BOTTOM PRIMARY NAVIGATION (5 Unified Destinations) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-[#E2E8DE] z-40 py-2 shadow-lg">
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
                className={`flex flex-col items-center justify-center py-1 rounded-2xl transition ${
                  isActive
                    ? 'text-emerald-800 font-black bg-emerald-50'
                    : 'text-stone-500 font-semibold hover:text-stone-800'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-emerald-800 stroke-[2.5]' : 'stroke-[1.75]'}`} />
                <span className="text-[11px] mt-0.5 leading-none">
                  {lang === 'en' ? tab.label : tab.labelTe}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* 8. SIMPLE BOOKING MODAL */}
      {bookingModalOpen && selectedMachine && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white rounded-t-3xl sm:rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-stone-200 animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="font-black text-lg text-stone-900">
                  {lang === 'en' ? 'Confirm Tractor Booking' : 'ట్రాక్టర్ బుకింగ్ నిర్ధారణ'}
                </h3>
                <p className="text-xs text-stone-500">
                  {selectedMachine.model || selectedMachine.name} • ₹{selectedMachine.ratePerHour} / hr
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
                  {selectedMachine.ownerName} has been notified. Tractor will arrive at your Tangipalli plot.
                </p>
                <button
                  onClick={() => {
                    setBookingModalOpen(false);
                    setBookingSuccess(false);
                  }}
                  className="mt-4 w-full py-3 bg-emerald-700 text-white font-bold rounded-2xl"
                >
                  Done
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 text-xs sm:text-sm space-y-2">
                  <div className="flex justify-between">
                    <span className="text-stone-500">Owner:</span>
                    <span className="font-bold text-stone-800">{selectedMachine.ownerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Field Location:</span>
                    <span className="font-bold text-stone-800">Tangipalli Survey #142/B</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500">Activity:</span>
                    <span className="font-bold text-emerald-800">Ploughing / Rotavator (3 Hours)</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t font-black text-stone-900 text-base">
                    <span>Est. Total Cost:</span>
                    <span className="text-emerald-700">₹2,550</span>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={() => setBookingSuccess(true)}
                    className="flex-1 py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white font-black text-sm rounded-2xl shadow-md transition"
                  >
                    Confirm & Book Now
                  </button>
                  <button
                    onClick={() => setBookingModalOpen(false)}
                    className="px-5 py-3.5 bg-stone-100 hover:bg-stone-200 text-stone-700 font-bold text-sm rounded-2xl transition"
                  >
                    Cancel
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
