import React, { useState, useEffect } from "react";
import { 
  Settings, Chrome, Phone, MessageSquare, Camera, Image, Music, 
  Video, Mail, Calendar, Clock, Calculator, CloudRain, Folder, 
  Globe, FileText, Mic, Compass, Flashlight, Palette, ShieldCheck, 
  ShoppingBag, Heart, CreditCard, HelpCircle, Users, Lock, Gamepad,
  Wifi, Map, Search, BookOpen, Activity, ArrowLeft
} from "lucide-react";

const SYSTEM_APPS = [
  { name: "Chrome", icon: Chrome, id: "chrome", color: "text-blue-500", bg: "bg-white" },
  { name: "Settings", icon: Settings, id: "settings", color: "text-gray-600", bg: "bg-gray-200" },
  { name: "Phone", icon: Phone, id: "phone", color: "text-green-500", bg: "bg-white" },
  { name: "Messages", icon: MessageSquare, id: "messages", color: "text-blue-400", bg: "bg-white" },
  { name: "Camera", icon: Camera, id: "camera", color: "text-black", bg: "bg-gray-100" },
  { name: "Gallery", icon: Image, id: "gallery", color: "text-yellow-500", bg: "bg-white" },
  { name: "Music", icon: Music, id: "music", color: "text-pink-500", bg: "bg-white" },
  { name: "Video", icon: Video, id: "video", color: "text-purple-500", bg: "bg-white" },
  { name: "Email", icon: Mail, id: "email", color: "text-red-500", bg: "bg-white" },
  { name: "Calendar", icon: Calendar, id: "calendar", color: "text-blue-600", bg: "bg-white" },
  { name: "Clock", icon: Clock, id: "clock", color: "text-black", bg: "bg-white" },
  { name: "Calculator", icon: Calculator, id: "calculator", color: "text-orange-500", bg: "bg-white" },
  { name: "Weather", icon: CloudRain, id: "weather", color: "text-blue-300", bg: "bg-white" },
  { name: "Files", icon: Folder, id: "files", color: "text-yellow-600", bg: "bg-white" },
  { name: "Browser", icon: Globe, id: "browser", color: "text-blue-500", bg: "bg-white" },
  { name: "Notes", icon: FileText, id: "notes", color: "text-yellow-400", bg: "bg-white" },
  { name: "Recorder", icon: Mic, id: "recorder", color: "text-red-400", bg: "bg-white" },
  { name: "Compass", icon: Compass, id: "compass", color: "text-gray-800", bg: "bg-white" },
  { name: "Torch", icon: Flashlight, id: "torch", color: "text-yellow-500", bg: "bg-black" },
  { name: "Themes", icon: Palette, id: "themes", color: "text-pink-400", bg: "bg-white" },
  { name: "Optimizer", icon: ShieldCheck, id: "optimizer", color: "text-green-600", bg: "bg-white" },
  { name: "AppGallery", icon: ShoppingBag, id: "appgallery", color: "text-red-500", bg: "bg-white" },
  { name: "Health", icon: Heart, id: "health", color: "text-red-400", bg: "bg-white" },
  { name: "Wallet", icon: CreditCard, id: "wallet", color: "text-blue-500", bg: "bg-white" },
  { name: "Tips", icon: HelpCircle, id: "tips", color: "text-yellow-500", bg: "bg-white" },
  { name: "Contacts", icon: Users, id: "contacts", color: "text-blue-400", bg: "bg-white" },
  { name: "PrivateSpace", icon: Lock, id: "privatespace", color: "text-purple-600", bg: "bg-white" },
  { name: "Games", icon: Gamepad, id: "games", color: "text-green-500", bg: "bg-white" },
  { name: "Wi-Fi", icon: Wifi, id: "wifi", color: "text-blue-600", bg: "bg-white" },
  { name: "Maps", icon: Map, id: "maps", color: "text-green-600", bg: "bg-white" },
  { name: "Search", icon: Search, id: "search", color: "text-blue-500", bg: "bg-white" },
  { name: "Books", icon: BookOpen, id: "books", color: "text-brown-500", bg: "bg-white" }
];

export default function App() {
  const [currentApp, setCurrentApp] = useState<string | null>(null);

  const openApp = (id: string) => setCurrentApp(id);
  const closeApp = () => setCurrentApp(null);

  return (
    <div className="w-full h-screen bg-slate-900 text-white font-sans overflow-hidden flex justify-center items-center">
      {/* Mobile Device Frame styling limits the width for realism */}
      <div className="w-full max-w-md h-full relative bg-gradient-to-b from-blue-900 to-indigo-900 shadow-lg overflow-hidden md:h-[90vh] md:rounded-[40px] md:border-8 border-black">
        
        {/* Status Bar */}
        <StatusBar />

        {/* Content Area */}
        <div className="w-full h-full relative pt-10">
          {!currentApp ? (
            <HomeScreen onLaunch={openApp} />
          ) : currentApp === "settings" ? (
            <SettingsScreen onClose={closeApp} />
          ) : currentApp === "chrome" ? (
            <ChromeScreen onClose={closeApp} />
          ) : (
            <GenericAppScreen name={SYSTEM_APPS.find(a => a.id === currentApp)?.name || "App"} onClose={closeApp} />
          )}
        </div>
        
        {/* Navigation Bar */}
        <div className="absolute bottom-0 w-full h-12 flex justify-center items-center bg-black/30 z-50">
          <button 
            onClick={closeApp}
            className="w-12 h-1 bg-white/50 rounded-full hover:bg-white transition-colors"
          />
        </div>
      </div>
    </div>
  );
}

function StatusBar() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute top-0 w-full px-6 py-2 flex justify-between items-center text-xs font-semibold z-50 text-white bg-gradient-to-b from-black/50 to-transparent">
      <span>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
      <div className="flex items-center gap-2">
        <Wifi size={14} />
        <Activity size={14} />
        <span>100%</span>
      </div>
    </div>
  );
}

function ClockWidget() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="mt-8 mb-12 flex flex-col items-center text-white">
      <h1 className="text-6xl font-light tracking-wider">
        {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </h1>
      <p className="text-sm font-medium mt-2">
        {time.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}
      </p>
    </div>
  );
}

function HomeScreen({ onLaunch }: { onLaunch: (id: string) => void }) {
  return (
    <div className="flex flex-col h-full px-4 pb-16">
      {/* Clock Widget */}
      <ClockWidget />

      {/* App Grid - 32 System Apps */}
      <div className="flex-1 overflow-y-auto hide-scrollbar">
        <div className="grid grid-cols-4 gap-y-6 gap-x-4 place-items-center">
          {SYSTEM_APPS.map((app) => (
            <button
              key={app.id}
              onClick={() => onLaunch(app.id)}
              className="flex flex-col items-center gap-1 w-16 group"
            >
              <div className={`w-14 h-14 ${app.bg} rounded-2xl flex items-center justify-center shadow-sm group-active:scale-95 transition-transform`}>
                <app.icon className={`w-7 h-7 ${app.color}`} />
              </div>
              <span className="text-[10px] text-white font-medium truncate w-full text-center">
                {app.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function SettingsScreen({ onClose }: { onClose: () => void }) {
  const [deviceMode, setDeviceMode] = useState("balanced");
  const [highPerf, setHighPerf] = useState(false);
  const [lowPerf, setLowPerf] = useState(false);

  const realFeatures = [
    "Wi-Fi", "Bluetooth", "Mobile Network", "Hotspot & Tethering", "Data Usage", 
    "Airplane Mode", "VPN", "Private DNS", "NFC", "Cast / Screen Mirroring",
    "Display & Brightness", "Dark Mode", "Eye Comfort", "Text Size & Weight", 
    "Screen Timeout", "Auto-Rotate Screen", "Refresh Rate", "Color Temperature", 
    "Home Screen Style", "Wallpapers", "Themes", "Icons", "Always On Display",
    "Sound & Vibration", "Ringtone", "Media Volume", "Alarm Volume", 
    "Do Not Disturb", "Haptic Feedback", "Notification Sounds",
    "Notifications", "Status Bar", "App Badges", "Lock Screen Notifications",
    "Biometrics & Passwords", "Fingerprint ID", "Face Recognition", "Lock Screen Password", 
    "App Lock", "Password Vault", "Privacy", "Location Services", "Camera Access", 
    "Microphone Access", "Find My Device", "Security Update", "Google Play Protect",
    "Apps", "Default Apps", "App Permissions", "App Twin", "Screen Time", "Digital Balance",
    "Battery", "Power Consumption Details", "Optimize Battery", "Smart Charge",
    "Storage", "Cleanup", "Memory Usage", "Accounts", "Google Services", "Cloud",
    "System & Updates", "Software Update", "System Navigation", "Language & Input", 
    "Date & Time", "Data Backup", "Reset Options", "About Phone"
  ];
  const requiredFeaturesCount = 67;
  const dummyFeatures = Array.from({ length: requiredFeaturesCount }).map((_, i) => realFeatures[i] || `Advanced Feature ${i + 1}`);

  return (
    <div className="absolute inset-0 bg-[#f1f3f5] text-black flex flex-col z-40 overflow-hidden">
      <div className="flex items-center gap-4 px-4 py-4 bg-white shadow-sm z-10">
        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-medium">Settings</h1>
      </div>

      <div className="flex-1 overflow-y-auto pb-16">
        <div className="px-4 py-6 text-sm text-gray-500 font-semibold uppercase">Performance Categories</div>
        
        {/* Feature 1: Device Mode Selection */}
        <div className="bg-white px-4 py-3 mb-1">
          <label className="text-base font-medium flex flex-col gap-2">
            Device Performance Profile
            <select 
              value={deviceMode} 
              onChange={(e) => setDeviceMode(e.target.value)}
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md border"
            >
              <option value="gaming">Gaming Mode</option>
              <option value="performance">Performance Mode</option>
              <option value="balanced">Balanced Mode</option>
              <option value="battery_saver">Battery Saver</option>
            </select>
          </label>
        </div>

        {/* Feature 2: High Performance Mode */}
        <div className="bg-white px-4 py-4 flex justify-between items-center mb-1">
          <span className="text-base">Turn High Performance Mode</span>
          <Toggle checked={highPerf} onChange={(c) => { setHighPerf(c); if(c) setLowPerf(false); }} />
        </div>

        {/* Feature 3: Low Performance Mode */}
        <div className="bg-white px-4 py-4 flex justify-between items-center mb-6">
          <span className="text-base">Turn Low Performance Mode</span>
          <Toggle checked={lowPerf} onChange={(c) => { setLowPerf(c); if(c) setHighPerf(false); }} />
        </div>

        <div className="px-4 py-2 text-sm text-gray-500 font-semibold uppercase">Other Settings</div>

        {/* Features 4 - 70 */}
        {dummyFeatures.map((featureName, index) => (
          <div key={index} className="bg-white px-4 py-4 flex justify-between items-center border-b border-gray-100 last:border-b-0">
            <span className="text-base text-gray-800">{featureName}</span>
            <span className="text-gray-300">›</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ChromeScreen({ onClose }: { onClose: () => void }) {
  const [url, setUrl] = useState("https://google.com");
  const [inputUrl, setInputUrl] = useState("google.com");

  return (
    <div className="absolute inset-0 bg-white text-black flex flex-col z-40">
      <div className="flex flex-col border-b shadow-sm z-10 pt-2">
        <div className="flex items-center gap-2 px-2 pb-2">
           <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
             <Activity className="text-gray-400 rotate-90" size={20} /> {/* Tabs icon hack */}
           </button>
           <div className="flex-1 bg-gray-100 rounded-full flex items-center px-4 py-2">
             <Lock size={14} className="text-gray-500 mr-2" />
             <input 
               type="text" 
               className="bg-transparent border-none outline-none w-full text-sm"
               defaultValue={inputUrl}
               onKeyDown={(e) => {
                 if (e.key === 'Enter') {
                   let next = e.currentTarget.value;
                   if (!next.startsWith('http')) next = 'https://' + next;
                   setUrl(next);
                 }
               }}
             />
           </div>
           <button onClick={onClose} className="p-2 text-blue-500 font-medium text-sm">
             Close
           </button>
        </div>
      </div>
      <div className="flex-1 bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center text-gray-500">
           <Globe size={48} className="mx-auto mb-4 text-blue-300" />
           <p className="text-lg font-medium">Chrome Browser Simulator</p>
           <p className="text-sm mt-2">Displaying: {url}</p>
        </div>
      </div>
    </div>
  );
}

function GenericAppScreen({ name, onClose }: { name: string, onClose: () => void }) {
  return (
    <div className="absolute inset-0 bg-white text-black flex flex-col z-40">
       <div className="flex items-center gap-4 px-4 py-4 bg-white shadow-sm z-10">
        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-medium">{name}</h1>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
        <Settings size={64} className="mb-4 text-gray-300 animate-spin-slow" />
        <p className="text-lg">{name} is running.</p>
      </div>
    </div>
  )
}

function Toggle({ checked, onChange }: { checked: boolean, onChange: (c: boolean) => void }) {
  return (
    <button 
      onClick={() => onChange(!checked)}
      className={`w-12 h-6 rounded-full p-1 transition-colors relative flex items-center ${checked ? 'bg-blue-500' : 'bg-gray-300'}`}
    >
      <div className={`w-4 h-4 bg-white rounded-full shadow-md transition-transform ${checked ? 'translate-x-6' : 'translate-x-0'}`} />
    </button>
  );
}

