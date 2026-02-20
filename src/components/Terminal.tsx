import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface TerminalProps {
  output: string[];
  isLoading?: boolean;
}

export const Terminal: React.FC<TerminalProps> = ({ output, isLoading }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [output]);

  return (
    <div className="bg-terminal-bg border border-terminal-border rounded-lg p-4 font-mono text-sm h-64 overflow-hidden flex flex-col relative">
      <div className="flex items-center gap-2 mb-2 border-bottom border-terminal-border pb-2 opacity-50">
        <div className="w-3 h-3 rounded-full bg-red-500/50" />
        <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
        <div className="w-3 h-3 rounded-full bg-green-500/50" />
        <span className="ml-2 text-xs uppercase tracking-widest">System Console</span>
      </div>
      
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto scrollbar-hide space-y-1"
      >
        {output.map((line, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.1 }}
            className="whitespace-pre-wrap break-all"
          >
            <span className="text-terminal-green mr-2">root@cyberops:~$</span>
            <span className="text-gray-300">{line}</span>
          </motion.div>
        ))}
        {isLoading && (
          <div className="flex items-center gap-2 text-terminal-amber">
            <span className="animate-pulse">_</span>
            <span>Processing...</span>
          </div>
        )}
      </div>
      
      <div className="scanline" />
    </div>
  );
};
