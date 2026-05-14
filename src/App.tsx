/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState, useEffect } from 'react';
import { Settings, Crosshair, MousePointer2, Smartphone, Cpu, Loader2, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type TabType = 'sens' | 'hud' | 'dpi' | 'overlay' | 'optimize';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('sens');

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 overflow-y-auto p-4 md:p-8 w-full max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-neon-primary to-neon-secondary mb-2">
            SensMaster FF
          </h1>
          <p className="text-slate-400 font-mono text-sm">Advanced calibration & optimization system.</p>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="w-full flex flex-col gap-6"
          >
            {activeTab === 'sens' && <SensitivitySection />}
            {activeTab === 'hud' && <HudSection />}
            {activeTab === 'dpi' && <DpiSection />}
            {activeTab === 'overlay' && <OverlaySection />}
            {activeTab === 'optimize' && <OptimizeSection />}
          </motion.div>
        </AnimatePresence>
      </main>
      <VirtualCrosshairOverlay />
    </div>
  );
}

// Sidebar Component
function Sidebar({ activeTab, setActiveTab }: { activeTab: TabType, setActiveTab: (t: TabType) => void }) {
  const navItems = [
    { id: 'sens', icon: Settings, label: 'Calibration' },
    { id: 'hud', icon: Crosshair, label: 'HUD Settings' },
    { id: 'dpi', icon: MousePointer2, label: 'DPI Analysis' },
    { id: 'overlay', icon: Smartphone, label: 'Overlay' },
    { id: 'optimize', icon: Cpu, label: 'Optimizer' },
  ];

  return (
    <aside className="w-16 lg:w-64 border-r border-slate-800 bg-slate-900/50 backdrop-blur-sm flex flex-col">
      <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-slate-800">
        <Crosshair className="w-8 h-8 text-neon-primary" />
        <span className="hidden lg:block ml-3 font-display font-bold text-lg text-white">SM<span className="text-neon-primary">_FF</span></span>
      </div>
      <nav className="flex-1 py-4 flex flex-col gap-2 px-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as TabType)}
            className={`flex items-center p-3 rounded-lg transition-all ${
              activeTab === item.id 
                ? 'bg-neon-primary/10 text-neon-primary border border-neon-primary/30' 
                : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
            }`}
          >
            <item.icon className="w-5 h-5 min-w-[20px]" />
            <span className="hidden lg:block ml-3 text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}

// Section 1: Sensitivity & Fire Button Data
function SensitivitySection() {
  const [os, setOs] = useState('Android');
  const [device, setDevice] = useState('Samsung Galaxy S23 Ultra');
  const [playstyle, setPlaystyle] = useState('Battle Royale');
  const [weapon, setWeapon] = useState('SMG');
  
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<any>(null);

  const calculateSens = () => {
    setIsLoading(true);
    setResults(null);
    
    // Simulating database search & crawler fallback
    setTimeout(() => {
      // Mock result logic
      const isClashSquad = playstyle === 'Clash Squad';
      const isShotgun = weapon === 'Shotgun';
      
      let baseSens = isClashSquad ? 190 : 175;
      if (isShotgun) baseSens += 10;
      
      let _source = "SensMaster Core DB";
      if (!device.toLowerCase().includes('samsung') && !device.toLowerCase().includes('iphone')) {
        _source = "Web Crawler (Community Forums Fallback)";
      }

      setResults({
        general: Math.min(baseSens, 200),
        redDot: Math.min(Math.max(baseSens - 4, 0), 200),
        scope2x: Math.min(Math.max(baseSens - 12, 0), 200),
        scope4x: Math.min(Math.max(baseSens - 25, 0), 200),
        sniperScope: 110,
        freeLook: 140,
        fireButtonSize: isShotgun ? 55 : 45,
        source: _source
      });
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Parameter Selection */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-2xl">
        <h2 className="text-xl font-display font-semibold mb-6 flex items-center">
          <Settings className="mr-2 w-5 h-5 text-neon-secondary" />
          Hardware & Playstyle Input
        </h2>
        
        <div className="space-y-4">
          <SelectField label="Operating System" value={os} onChange={setOs} options={['Android', 'iOS', 'PC']} />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm text-slate-400 font-medium">Device Model</label>
            <input 
              type="text" 
              value={device} 
              onChange={e => setDevice(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm focus:outline-none focus:border-neon-primary transition-colors font-mono"
              placeholder="e.g. iPhone 14 Pro Max..."
            />
          </div>
          <SelectField label="Playstyle Focus" value={playstyle} onChange={setPlaystyle} options={['Battle Royale', 'Clash Squad', 'Custom Room']} />
          <SelectField label="Preferred Weapon" value={weapon} onChange={setWeapon} options={['SMG', 'Shotgun', 'Sniper']} />
          
          <button 
            onClick={calculateSens}
            disabled={isLoading}
            className="w-full mt-6 bg-gradient-to-r from-neon-primary to-neon-primary border-none shadow-lg shadow-neon-primary/20 text-slate-950 font-bold py-3 rounded-lg flex items-center justify-center transition-transform hover:scale-[1.02] active:scale-95 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
          >
            {isLoading ? <><Loader2 className="w-5 h-5 animate-spin mr-2" /> Calculating Algorithm...</> : 'Synthesize Configuration'}
          </button>
        </div>
      </div>

      {/* Results Panel */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
          <Crosshair className="w-64 h-64" />
        </div>
        <h2 className="text-xl font-display font-semibold mb-6">Perfect Output</h2>
        
        {!results && !isLoading && (
          <div className="flex flex-col items-center justify-center h-64 text-slate-500">
            <Crosshair className="w-12 h-12 mb-4 opacity-50" />
            <p>Awaiting parameters.</p>
          </div>
        )}

        {isLoading && (
          <div className="flex flex-col items-center justify-center h-64 text-neon-primary space-y-4">
            <Loader2 className="w-12 h-12 animate-spin" />
            <p className="font-mono text-sm animate-pulse text-slate-400">Crawling device databases...</p>
          </div>
        )}

        {results && !isLoading && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6 relative z-10">
            <div className="bg-slate-950/80 p-4 rounded-lg font-mono text-xs border border-slate-800 flex justify-between items-center">
              <span className="text-slate-400">Data Source:</span>
              <span className={results.source.includes('Crawler') ? 'text-neon-secondary' : 'text-neon-primary'}>{results.source}</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <SensMetric label="General" value={results.general} isHero />
              <SensMetric label="Red Dot" value={results.redDot} />
              <SensMetric label="2x Scope" value={results.scope2x} />
              <SensMetric label="4x Scope" value={results.scope4x} />
              <SensMetric label="Sniper Scope" value={results.sniperScope} />
              <SensMetric label="Free Look" value={results.freeLook} />
            </div>

            <div className="mt-6 p-4 rounded-xl bg-neon-secondary/10 border border-neon-secondary/30 flex items-center justify-between">
              <div>
                <h4 className="font-display font-bold text-neon-secondary">Recommended Fire Button</h4>
                <p className="text-xs text-slate-400 mt-1">Sized perfectly to prevent drag mis-clicks.</p>
              </div>
              <div className="text-3xl font-mono font-bold text-neon-secondary">{results.fireButtonSize}%</div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// Specific Section UI
function HudSection() {
  const [fingers, setFingers] = useState(3);
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-2xl">
      <h2 className="text-xl font-display font-semibold mb-6">HUD Layout Reference</h2>
      
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {[2,3,4,5,6].map(num => (
          <button 
            key={num} 
            onClick={() => setFingers(num)}
            className={`px-4 py-2 rounded font-mono text-sm whitespace-nowrap transition-colors ${fingers === num ? 'bg-neon-primary text-slate-950 font-bold' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
          >
            {num}-Finger Claw
          </button>
        ))}
        <button 
          onClick={() => setFingers(99)}
          className={`px-4 py-2 rounded font-mono text-sm whitespace-nowrap transition-colors ${fingers === 99 ? 'bg-neon-secondary text-slate-950 font-bold' : 'bg-slate-800 text-slate-400 hover:bg-slate-700'}`}
        >
          PC Emulators
        </button>
      </div>

      <div className="aspect-video w-full max-w-3xl mx-auto bg-slate-950 border border-slate-800 rounded-xl relative overflow-hidden flex items-center justify-center p-4">
        {fingers === 99 ? (
          <div className="text-center max-w-md">
            <MousePointer2 className="w-12 h-12 mx-auto text-slate-400 mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">PC Guidelines</h3>
            <p className="text-slate-400 text-sm">Keep default in-game keybind positions structurally sound, but shrink all on-screen buttons to minimum size and lower opacity to 10% to prevent visual clutter. Engine aims best when screen center is unobstructed.</p>
          </div>
        ) : (
          <div className="w-full h-full border-2 border-slate-800/50 rounded-lg relative bg-slate-900/50 p-2">
            <span className="absolute top-2 left-2 text-xs font-mono text-slate-500 opacity-50">Simulation Frame</span>
            {/* Mocking HUD elements abstractly */}
             <div className="absolute top-[10%] left-[10%] w-16 h-16 bg-slate-700/50 rounded-full border border-slate-600 flex items-center justify-center text-[10px] text-slate-400">Map</div>
             <div className="absolute top-[80%] left-[15%] w-24 h-24 bg-neon-secondary/20 rounded-full border border-neon-secondary/30 flex items-center justify-center text-xs text-neon-secondary opacity-50">Sprint/Move</div>
             
             {fingers >= 3 && <div className="absolute top-[20%] left-[15%] w-12 h-12 bg-white/10 rounded-full border border-white/20" />}
             {fingers >= 4 && <div className="absolute top-[15%] right-[20%] w-16 h-16 bg-white/10 rounded-full border border-white/20 flex items-center justify-center text-xs opacity-60">Aim</div>}
             {fingers >= 5 && <div className="absolute top-[10%] right-[35%] w-10 h-10 bg-white/10 rounded-full border border-white/20 flex items-center justify-center text-xs opacity-60">Peek</div>}
             
             <div className="absolute top-[60%] right-[25%] w-20 h-20 bg-neon-primary/30 rounded-full border box-border border-neon-primary flex items-center justify-center font-bold text-neon-primary shadow-[0_0_15px_rgba(16,185,129,0.3)]">FIRE</div>
             
             <div className="absolute bottom-[10%] right-[10%] w-12 h-12 bg-white/10 rounded-full border border-white/20" />
             <div className="absolute bottom-[25%] right-[12%] w-10 h-10 bg-white/10 rounded-full border border-white/20" />
          </div>
        )}
      </div>
    </div>
  );
}

function DpiSection() {
  const [device, setDevice] = useState('');
  const [dpi, setDpi] = useState<number | null>(null);

  const analyzeDpi = () => {
    // Fake logic for visual representation
    if(device.toLowerCase().includes('iphone')) setDpi(120); // iOS usually refers to slider sensitivity rather than DPI but we fake it
    else setDpi(Math.floor(Math.random() * (600 - 390) + 390));
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-2xl max-w-2xl">
      <h2 className="text-xl font-display font-semibold mb-6">DPI Synchronization</h2>
      <p className="text-slate-400 text-sm mb-6">Device-specific sub-pixel mapping to prevent crosshair jitter and sync with perfect sensitivity.</p>
      
      <div className="space-y-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm text-slate-400 font-medium">Target Device Model</label>
          <input 
            type="text" 
            value={device} 
            onChange={e => setDevice(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm focus:outline-none focus:border-neon-primary transition-colors font-mono"
            placeholder="e.g. Poco X3 Pro..."
          />
        </div>
        <button onClick={analyzeDpi} className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors font-medium">Extract Best DPI</button>
      </div>

      {dpi && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8 p-6 bg-slate-950 rounded-xl border border-neon-primary/30 flex items-center justify-between">
          <div>
            <h3 className="font-mono text-neon-primary mb-1">Recommended DPI Value</h3>
            <p className="text-xs text-slate-500 max-w-xs xl:max-w-md">Access Developer Options in Settings to modify "Smallest Width" / DPI.</p>
          </div>
          <div className="text-4xl font-display font-bold text-white tracking-widest">{dpi}</div>
        </motion.div>
      )}
    </div>
  );
}

function OverlaySection() {
  // Uses global event dispatch to interact with App level layout
  const [enabled, setEnabled] = useState(false);
  
  useEffect(() => {
    const event = new CustomEvent('toggleCrosshair', { detail: enabled });
    window.dispatchEvent(event);
  }, [enabled]);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-2xl max-w-xl">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-display font-semibold">Virtual Crosshair</h2>
          <p className="text-slate-400 text-sm mt-1">Render an external sniper dot superimposed on the screen.</p>
        </div>
        <button 
          onClick={() => setEnabled(!enabled)}
          className={`w-14 h-8 rounded-full transition-colors flex items-center px-1 ${enabled ? 'bg-neon-primary' : 'bg-slate-700'}`}
        >
          <motion.div layout className={`w-6 h-6 bg-white rounded-full shadow-md ${enabled ? 'ml-auto' : ''}`} />
        </button>
      </div>

      <div className="p-4 bg-slate-950 rounded-lg border border-slate-800 mb-4 flex items-center justify-center py-12">
         {/* Visual demo */}
         <div className="w-12 h-12 relative flex items-center justify-center">
            <div className="absolute w-[2px] h-3 bg-neon-primary top-0"></div>
            <div className="absolute w-[2px] h-3 bg-neon-primary bottom-0"></div>
            <div className="absolute w-3 h-[2px] bg-neon-primary left-0"></div>
            <div className="absolute w-3 h-[2px] bg-neon-primary right-0"></div>
            <div className="absolute w-1 h-1 bg-red-500 rounded-full"></div>
         </div>
      </div>
      
      <p className="text-xs font-mono text-slate-500 text-center">
        Note: When active, the crosshair will be fixed to the exact center of this window window (simulating mobile overlay permission).
      </p>
    </div>
  );
}

function OptimizeSection() {
  const [optTab, setOptTab] = useState<'mobile' | 'pc'>('mobile');
  const [terminal, setTerminal] = useState<string[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);

  const runScript = (name: string, description: string) => {
    if(isProcessing) return;
    setIsProcessing(true);
    setTerminal(prev => [...prev, `[init] Executing script: ${name}...`]);
    
    setTimeout(() => setTerminal(prev => [...prev, `> Validating ${description}...`]), 600);
    setTimeout(() => setTerminal(prev => [...prev, `> Patching memory registries... OK`]), 1200);
    setTimeout(() => setTerminal(prev => [...prev, `[success] ${name} applied. Kernel optimal.`]), 2000);
    setTimeout(() => setIsProcessing(false), 2000);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-2xl flex flex-col md:flex-row min-h-[500px]">
      {/* Controls */}
      <div className="w-full md:w-1/2 p-6 border-b md:border-b-0 md:border-r border-slate-800">
        <h2 className="text-xl font-display font-semibold mb-6">System Engine Optimizer</h2>
        
        <div className="flex bg-slate-950 rounded-lg p-1 mb-6">
          <button onClick={() => setOptTab('mobile')} className={`flex-1 py-2 text-sm font-medium rounded transition-colors ${optTab === 'mobile' ? 'bg-slate-800 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}>Mobile Hacks</button>
          <button onClick={() => setOptTab('pc')} className={`flex-1 py-2 text-sm font-medium rounded transition-colors ${optTab === 'pc' ? 'bg-slate-800 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}>PC Tweaks</button>
        </div>

        <div className="space-y-3">
          {optTab === 'mobile' ? (
            <>
              <OptAction icon={Cpu} name="Boost Sensitivity" desc="Force smoother touch response" onClick={() => runScript('Boost Sens', 'touch sampling rate')} disabled={isProcessing} />
              <OptAction icon={Play} name="Reduce Lag" desc="Optimize GPU frame pacing" onClick={() => runScript('Lag Reducer', 'fps governor')} disabled={isProcessing} />
              <OptAction icon={Crosshair} name="Aimlock Config" desc="Prioritize game in RAM" onClick={() => runScript('Aimlock.json', 'background task killer')} disabled={isProcessing} />
              <OptAction icon={Settings} name="Reg Lock" desc="Optimize android system files" onClick={() => runScript('Reg Lock Script', 'sys/class injection')} disabled={isProcessing} />
            </>
          ) : (
            <>
               <OptAction icon={MousePointer2} name="Reg Mouse" desc="Zero-delay mouse fix" onClick={() => runScript('RegMouse.bat', 'HKCU\\Control Panel\\Mouse')} disabled={isProcessing} />
               <OptAction icon={Cpu} name="Reduce Lag" desc="Clear Temp & disable bloatware" onClick={() => runScript('Clean.bat', 'temp files & services.msc')} disabled={isProcessing} />
               <OptAction icon={Loader2} name="Lighter Crosshair" desc="RAM Cache flush" onClick={() => runScript('FlushMem.exe', 'ISLC memory standby list')} disabled={isProcessing} />
               <OptAction icon={Crosshair} name="Headshot Aim" desc="TimerResolution tweak" onClick={() => runScript('Aim_Delay_Remove', 'NtSetTimerResolution')} disabled={isProcessing} />
            </>
          )}
        </div>
      </div>

      {/* Terminal View */}
      <div className="w-full md:w-1/2 bg-[#09090b] p-4 font-mono text-xs overflow-y-auto">
        <div className="text-slate-500 mb-4 border-b border-slate-800 pb-2">
          SensMaster Terminal v2.0 - [SYSTEM: {optTab.toUpperCase()}]
          <br/>Ready for script execution...
        </div>
        <div className="space-y-1">
          {terminal.map((line, i) => (
            <div key={i} className={`${line.includes('[success]') ? 'text-neon-primary' : line.includes('error') ? 'text-red-500' : 'text-slate-300'}`}>
              {line}
            </div>
          ))}
          {isProcessing && <div className="text-neon-secondary flex items-center"><Loader2 className="w-3 h-3 animate-spin mr-2" /> <span>executing_payload...</span></div>}
        </div>
      </div>
    </div>
  );
}


// Shared Utilities

function SelectField({ label, value, onChange, options }: { label: string, value: string, onChange: (v: string) => void, options: string[] }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm text-slate-400 font-medium">{label}</label>
      <div className="relative">
        <select 
          value={value} 
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-sm appearance-none focus:outline-none focus:border-neon-primary transition-colors cursor-pointer"
        >
          {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-500">
          <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
        </div>
      </div>
    </div>
  );
}

function SensMetric({ label, value, isHero = false }: { label: string, value: number, isHero?: boolean }) {
  return (
    <div className={`p-4 rounded-xl border flex flex-col items-center justify-center text-center ${isHero ? 'bg-neon-primary/10 border-neon-primary/30 col-span-2 py-6' : 'bg-slate-950/50 border-slate-800'}`}>
      <span className="text-slate-400 text-xs uppercase tracking-wider mb-1">{label}</span>
      <span className={`font-display font-medium leading-none ${isHero ? 'text-5xl text-neon-primary shadow-neon-primary' : 'text-2xl text-white'}`}>{value}</span>
    </div>
  );
}

function OptAction({ icon: Icon, name, desc, onClick, disabled }: { icon: any, name: string, desc: string, onClick: () => void, disabled: boolean }) {
  return (
    <button 
      onClick={onClick}
      disabled={disabled}
      className="w-full flex items-center text-left p-3 rounded-lg hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-700 disabled:opacity-50 disabled:pointer-events-none"
    >
      <div className="w-10 h-10 rounded bg-slate-950 flex items-center justify-center mr-3 border border-slate-800">
        <Icon className="w-5 h-5 text-neon-secondary" />
      </div>
      <div>
        <h4 className="font-medium text-sm text-slate-200">{name}</h4>
        <p className="text-xs text-slate-500">{desc}</p>
      </div>
    </button>
  );
}

function VirtualCrosshairOverlay() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      const customEvent = e as CustomEvent<boolean>;
      setActive(customEvent.detail);
    };
    window.addEventListener('toggleCrosshair', handler);
    return () => window.removeEventListener('toggleCrosshair', handler);
  }, []);

  if (!active) return null;

  return (
    <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-50">
       <div className="relative w-8 h-8 flex items-center justify-center">
            <div className="absolute w-[2px] h-3 bg-[#10b981] top-[-2px]"></div>
            <div className="absolute w-[2px] h-3 bg-[#10b981] bottom-[-2px]"></div>
            <div className="absolute w-3 h-[2px] bg-[#10b981] left-[-2px]"></div>
            <div className="absolute w-3 h-[2px] bg-[#10b981] right-[-2px]"></div>
            <div className="absolute w-[3px] h-[3px] bg-red-600 rounded-full shadow-[0_0_5px_red]"></div>
       </div>
    </div>
  );
}

