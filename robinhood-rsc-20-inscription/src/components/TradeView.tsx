import React from 'react';
import { TrendingUp } from 'lucide-react';

export const TradeView: React.FC = () => {
  const DEX_SCREENER_EMBED = "https://dexscreener.com/robinhood/0x7cc75d44e66539b221264ca1f82e835d0c58212d?embed=1&theme=dark&info=0&trades=0";

  return (
    <section id="trade" className="py-20 border-t border-[#00FF66]/20 bg-[#0A0F0C] relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,255,102,0.05),transparent_50%)]"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col gap-8">
          {/* Chart Panel */}
          <div className="w-full bg-[#0D140F] border border-[#00FF66]/20 rounded-3xl overflow-hidden shadow-[0_0_30px_rgba(0,255,102,0.05)] h-[700px] flex flex-col">
            <div className="p-4 border-b border-[#00FF66]/10 flex items-center justify-between bg-[#151E17]">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-[#00FF66]" />
                <h3 className="text-white font-mono font-bold">RSC / WETH Chart</h3>
              </div>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-[#00FF66]/10 text-[#00FF66] text-xs font-mono rounded border border-[#00FF66]/20">Sushiswap V3 (Robinhood Chain)</span>
              </div>
            </div>
            
            <div className="flex-1 w-full bg-black">
              <iframe 
                src={DEX_SCREENER_EMBED}
                className="w-full h-full border-0"
                title="RSC Chart"
              ></iframe>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
