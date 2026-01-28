import React, { useState } from 'react';
import StatusBar from '../components/StatusBar';
import BottomNav from '../components/BottomNav';
import { Call } from '../types';

const callsData: Call[] = [
  { id: 1, name: "Olivia 🍊", type: "missed", label: "mobile", time: "10:42 AM", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAS1CLWsNvex5NMzy3S7f6q19475AA5TpMorQs8KbJmMGuTN1v4cOUKDcTeHVInGKsDgjgGD7iJwX5I7Kt66fuq-mKtEwKNpfSdf6Fq4aNjPKrDH6uIbI3mOiRpLt8kplXYGBjC0Fs3kiYE1YuIOFjVFxvrGUUsBqN7kkB3YnnYfQGFuzErFz6-KsvDChFgJpz3Gl_keZUvSPlwAHahj4NiDR1pqgaNKzhj0nXc5FeEbAhxfBMIa8eOTRKszA15c6FUtvlBa_wbSA8", destructive: true },
  { id: 2, name: "Bark & Meow Universe 🦴", type: "outgoing", label: "FaceTime Audio", time: "Yesterday", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAxXyNpcLh9h_d1VyaWxOuybipPwtZD1U8ZFYQaz9M7boPjeBJ3OO5KouGCOklElMaXqskxtKGO1wNZbz_f5eT3vGuwiYmvfetmcj1d-SPctySk_bwAT5WklkvBvP9CGQG-ZiM2MidQN2vC2mqRkRxo7dMr5NDfavp5pITrQmD-3Z5mAW7md_Osqk0P1n_cHri0n5aPmHyTzuNhQsIPiDGNgNEBg9AvYh_E6LbzyiF73WcF6m3YExIjoXZhWGbi7NdTobFdcBwR1uk" },
  { id: 3, name: "Morgan 🧃", type: "incoming", label: "Flower Audio", time: "Sunday", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD15x0I0vPzk-xryzcaEdT3Hjn_S2eA3qRyjWawQ-PL6vWASOgGE9gaRyyT5TG133FZF-MtH3c0MA4Yp-xhMFE8JNVziX0CZTq9uU8Lk7SZXpqWvb7ghm8SaWuehlO863IiPZv_w6tZJ0CgtWeZ5Tc7j2LRh4OeYiucFa4pJe74QrwPSvQmx564MSLSRPbYNC8nPSpz8xW2trMoG_8qtcpQk--8oKrIV9f5GKRZe_LQd0COJqqaPp3aEcvIndEIQ9boJV3ja98pQvA" },
  { id: 4, name: "Sophia Wilson (3)", type: "video", label: "Flower Video", time: "Sunday", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDAnr5PxAhL6IJD0z49_1FqKvNtoW-WxdvvVzFNVjPRTqnzhk-LTwXdIRrDBmlJbe6VqaCnjaQ7hzi5u-nx_bsSO2Qm7YFWcntFyuPC4y3Uq31tJmZf5JKdi1E7oUrkaeMtVI93XmazukMW051yF3lqW8Qi55VGqu2BRMATSq4x5h1dNgDhym3MzePxiJg2jj1cSWe95Lr0EUoA1yWl1ArLTdB1RDGVw2BfcpjsaDILNRJ_U54WEHwgdWsRz187xjaQjh8jlyebamA" },
  { id: 5, name: "WanderlustTraveler ✈️", type: "incoming", label: "mobile", time: "10/24/23", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFEo2GWfRl8-fYgqMaEkXExC-Pe_U2rfqjYC4qlo8Uj9PyT9JPUlzpmgh9nm5EvnrnF75mD_AlXlCZLAz1BsGUdNWRSpsI8ykYIApvggE10op8RBiA3vmne0HVUo8lAxDeqMlW17gXRTf3QXW3PjtraoVe-SpkCCtA8Os9U0KACIQBpulRnUsRhASrCYp-IUvPqvmJJKPVQOCMdn0I3N4DGYKdCOFnEC92DJufg-_3NsQnObpSbhPIW7vuk6yIvhiI08R6hLboZ8M" },
  { id: 6, name: "James Jackson", type: "missed", label: "Flower Audio", time: "10/21/23", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAJB0dQ752EDy204ADrWE8wtG14E8Q2FPIQ6PmYspUfNZeq8vkrA4eLb8BSrst_urPrE_2IE-szf7uMe26kkZj1n3CzRawFNmdeOWWr-7CeO0LuLcVir2ZUn0LUBt4hSQlQKU2H-f65nIA_m1vFg-gtzllPDU0NJGySkZDL-G_hBZtQNNLOomO35jZa9hPkNO9sxG0LuFpx9ommueQnu88QldUIcXIWygpWMtPTh27wbnYaqVz4d4oSiV4Mw_Eb6KriseZanM3qOOE", destructive: true },
];

const Calls: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'missed'>('all');

  const filteredData = filter === 'all' 
    ? callsData 
    : callsData.filter(c => c.type === 'missed');

  const getIcon = (type: string) => {
    switch(type) {
      case 'missed': return 'call_missed';
      case 'outgoing': return 'call_made';
      case 'incoming': return 'call_received';
      case 'video': return 'videocam';
      default: return 'call';
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen text-text-light dark:text-text-dark flex flex-col pb-24 md:pb-0 md:pl-24 transition-colors duration-200">
      <StatusBar />
      <div className="pt-2 px-5 pb-2 flex justify-between items-center bg-background-light dark:bg-background-dark z-20 sticky top-0">
        <h1 className="text-3xl font-bold tracking-tight">Calls</h1>
        <button className="text-primary-ios text-lg font-medium active:opacity-50 transition-opacity">Edit</button>
      </div>
      <div className="px-4 pb-4 bg-background-light dark:bg-background-dark z-20">
        <div className="bg-[#767680]/15 dark:bg-[#767680]/25 rounded-lg p-0.5 flex relative max-w-md mx-auto md:mx-0">
          {/* Animated Background Pill */}
          <div 
            className={`absolute top-0.5 bottom-0.5 w-[calc(50%-2px)] bg-surface-light dark:bg-[#636366] rounded-[7px] shadow-sm transition-all duration-300 ease-spring ${filter === 'all' ? 'left-0.5' : 'left-[calc(50%+1px)]'}`}
          ></div>
          
          <button 
            onClick={() => setFilter('all')}
            className={`flex-1 relative z-10 py-1.5 text-[13px] font-semibold transition-colors duration-200 ${filter === 'all' ? 'text-black dark:text-white' : 'text-text-light dark:text-white'}`}
          >
            All
          </button>
          <button 
            onClick={() => setFilter('missed')}
            className={`flex-1 relative z-10 py-1.5 text-[13px] font-semibold transition-colors duration-200 ${filter === 'missed' ? 'text-black dark:text-white' : 'text-text-light dark:text-white'}`}
          >
            Missed
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-24 md:pb-6 max-w-4xl mx-auto w-full">
        <div className="bg-surface-light dark:bg-surface-dark rounded-xl overflow-hidden shadow-sm mb-6 transition-all duration-300">
          {filteredData.map((call, index) => (
            <div 
              key={call.id} 
              className="group flex items-center p-3 pl-4 border-b border-gray-200 dark:border-gray-800 active:bg-gray-100 dark:active:bg-gray-800 transition-colors cursor-pointer last:border-0 opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="relative">
                <img alt={call.name} className="w-10 h-10 rounded-full object-cover group-hover:scale-105 transition-transform" src={call.img} />
              </div>
              <div className="flex-1 ml-3 min-w-0">
                <div className="flex justify-between items-baseline">
                  <h3 className={`text-[17px] font-semibold truncate ${call.destructive ? 'text-destructive' : ''} group-hover:text-primary-ios transition-colors`}>{call.name}</h3>
                  <span className="text-[15px] text-text-secondary-light dark:text-text-secondary-dark font-normal">{call.time}</span>
                </div>
                <div className="flex items-center text-[15px] text-text-secondary-light dark:text-text-secondary-dark space-x-1">
                  <span className="material-icons-round text-sm">{getIcon(call.type)}</span>
                  <span className="truncate">{call.label}</span>
                </div>
              </div>
              <button className="ml-2 p-2 text-primary-ios hover:scale-110 active:scale-95 transition-transform">
                <span className="material-icons-outlined text-2xl">info</span>
              </button>
            </div>
          ))}
          {filteredData.length === 0 && (
              <div className="p-8 text-center text-text-secondary-light animate-fade-in-up">No missed calls</div>
          )}
        </div>
        <div className="text-center pb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark flex items-center justify-center gap-1">
            <span className="material-icons-outlined text-base">lock</span>
            Your personal calls are end-to-end encrypted
          </p>
        </div>
      </div>

      <button className="fixed bottom-24 md:bottom-12 right-6 w-14 h-14 bg-primary-ios rounded-full shadow-lg flex items-center justify-center text-white active:scale-90 hover:scale-105 transition-all z-30 group">
        <span className="material-icons-round text-2xl group-hover:rotate-12 transition-transform">dialpad</span>
      </button>
      <BottomNav />
    </div>
  );
};

export default Calls;