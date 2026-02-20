import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CATEGORIES, Category, Tool } from './constants';
import { Shield, ChevronRight, Terminal as TerminalIcon, Info, Cpu, Network } from 'lucide-react';
import { Terminal } from './components/Terminal';
import { simulateToolOutput, performOSINT } from './services/geminiService';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category>(CATEGORIES[0]);
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [terminalOutput, setTerminalOutput] = useState<string[]>(["System initialized. Welcome to CyberOps Suite.", "Ready for commands."]);
  const [isLoading, setIsLoading] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const handleToolClick = async (tool: Tool) => {
    setSelectedTool(tool);
    setIsLoading(true);
    setTerminalOutput(prev => [...prev, `Launching ${tool.name}...`]);
    
    const output = await simulateToolOutput(tool.name, selectedCategory.title);
    setTerminalOutput(prev => [...prev, output]);
    setIsLoading(false);
  };

  const handleRunCommand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const cmd = inputValue;
    setInputValue("");
    setTerminalOutput(prev => [...prev, `Executing: ${cmd}`]);
    setIsLoading(true);

    let output = "";
    if (selectedCategory.id === 'osint') {
      output = await performOSINT(cmd);
    } else {
      output = await simulateToolOutput(selectedTool?.name || "Generic Tool", selectedCategory.title, cmd);
    }

    setTerminalOutput(prev => [...prev, output]);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-terminal-bg text-gray-300 font-sans relative overflow-hidden">
      <div className="crt-overlay" />
      
      {/* Sidebar */}
      <aside className="w-full lg:w-80 border-r border-terminal-border bg-black/40 backdrop-blur-md z-10 flex flex-col h-screen overflow-y-auto">
        <div className="p-6 border-b border-terminal-border flex items-center gap-3">
          <Shield className="text-terminal-green w-8 h-8 terminal-glow" />
          <div>
            <h1 className="text-xl font-bold tracking-tighter text-white">CYBEROPS</h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-terminal-green/70">Security Suite v1.0</p>
          </div>
        </div>

        <nav className="flex-1 py-4">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat);
                setSelectedTool(null);
              }}
              className={`w-full flex items-center gap-3 px-6 py-3 transition-all duration-200 group ${
                selectedCategory.id === cat.id 
                  ? 'bg-terminal-green/10 text-terminal-green border-r-2 border-terminal-green' 
                  : 'hover:bg-white/5 text-gray-500 hover:text-gray-300'
              }`}
            >
              <cat.icon className={`w-5 h-5 ${selectedCategory.id === cat.id ? 'terminal-glow' : ''}`} />
              <span className="text-sm font-medium text-left flex-1">{cat.title}</span>
              <ChevronRight className={`w-4 h-4 transition-transform ${selectedCategory.id === cat.id ? 'rotate-90' : 'opacity-0 group-hover:opacity-100'}`} />
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-terminal-border bg-black/20">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-gray-600 mb-2">
            <div className="w-1.5 h-1.5 rounded-full bg-terminal-green animate-pulse" />
            System Status: Online
          </div>
          <p className="text-[10px] text-gray-500 leading-relaxed italic">
            "For educational purposes only. Users are responsible for legal compliance."
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden z-10">
        <header className="p-6 border-b border-terminal-border bg-black/20 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">{selectedCategory.title}</h2>
            <p className="text-sm text-gray-500">{selectedCategory.description}</p>
          </div>
          <div className="flex gap-4">
            <div className="px-3 py-1 rounded bg-terminal-border border border-white/5 text-[10px] uppercase tracking-widest flex items-center gap-2">
              <Cpu className="w-3 h-3" />
              CPU: 12%
            </div>
            <div className="px-3 py-1 rounded bg-terminal-border border border-white/5 text-[10px] uppercase tracking-widest flex items-center gap-2 text-terminal-green">
              <Network className="w-3 h-3" />
              Net: Active
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {selectedCategory.tools.map((tool) => (
              <motion.button
                key={tool.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleToolClick(tool)}
                className={`p-6 rounded-xl border text-left transition-all duration-300 group relative overflow-hidden ${
                  selectedTool?.id === tool.id
                    ? 'bg-terminal-green/5 border-terminal-green shadow-[0_0_20px_rgba(0,255,65,0.1)]'
                    : 'bg-white/5 border-white/10 hover:border-terminal-green/50'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg ${selectedTool?.id === tool.id ? 'bg-terminal-green text-black' : 'bg-white/5 text-terminal-green'}`}>
                    <tool.icon className="w-6 h-6" />
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <TerminalIcon className="w-4 h-4 text-terminal-green" />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-terminal-green transition-colors">{tool.name}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{tool.description}</p>
                
                {selectedTool?.id === tool.id && (
                  <div className="absolute bottom-0 left-0 h-1 bg-terminal-green w-full animate-pulse" />
                )}
              </motion.button>
            ))}
          </div>

          {selectedTool && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <Info className="text-terminal-amber w-5 h-5" />
                <h4 className="text-sm font-bold uppercase tracking-widest text-white">Active Session: {selectedTool.name}</h4>
              </div>
              <form onSubmit={handleRunCommand} className="flex gap-4">
                <div className="flex-1 relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-terminal-green font-mono">$</span>
                  <input 
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={selectedCategory.id === 'osint' ? "Enter domain, IP, or username..." : "Enter parameters or command..."}
                    className="w-full bg-black/40 border border-white/10 rounded-lg py-3 pl-10 pr-4 font-mono text-sm focus:outline-none focus:border-terminal-green/50 transition-colors"
                  />
                </div>
                <button 
                  type="submit"
                  disabled={isLoading}
                  className="px-8 py-3 bg-terminal-green text-black font-bold rounded-lg hover:bg-terminal-green/80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed uppercase text-xs tracking-widest"
                >
                  Execute
                </button>
              </form>
            </motion.div>
          )}
        </div>

        {/* Terminal Section */}
        <div className="p-6 bg-black/40 border-t border-terminal-border">
          <Terminal output={terminalOutput} isLoading={isLoading} />
        </div>
      </main>
    </div>
  );
}
