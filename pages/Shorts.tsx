import React, { useState } from 'react';
import StatusBar from '../components/StatusBar';
import BottomNav from '../components/BottomNav';

const Shorts: React.FC = () => {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [paused, setPaused] = useState(false);
  const [following, setFollowing] = useState(false);

  const handleTogglePlay = () => {
    setPaused(!paused);
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLiked(!liked);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark font-sans h-screen flex justify-center items-center overflow-hidden md:pl-24">
      <div className="w-full h-full max-w-md bg-black relative flex flex-col overflow-hidden shadow-2xl md:rounded-2xl md:h-[90vh]">
        {/* Transparent Status Bar for Full Screen feel */}
        <div className="absolute top-0 w-full h-12 z-50 flex justify-between items-end px-6 pb-2 text-white">
          <span className="font-semibold text-sm">9:41</span>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-rounded text-sm">signal_cellular_alt</span>
            <span className="material-symbols-rounded text-sm">wifi</span>
            <span className="material-symbols-rounded text-sm">battery_full</span>
          </div>
        </div>
        
        <div className="flex-1 relative bg-gray-900 snap-y snap-mandatory overflow-y-scroll no-scrollbar md:rounded-2xl">
          {/* Video Item 1 */}
          <div className="w-full h-full relative snap-start shrink-0" onClick={handleTogglePlay}>
            <img alt="Car drifting on a track with smoke" className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${paused ? 'scale-105 blur-sm brightness-75' : 'scale-100'}`} src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcAFGBNIuRB9YbEaqts70-brficzqzARnkaWLkziHMtpxuyD64YqqREqf-wfWAKwkPS6NV1XEv6qM22IFPSQue7LTXOmTKny0EsIZrpcnlWD9Es1S1TnCxQ3wN2YCbNQxgLh5mLYnEckbfy5ZTf5egJXPB0SiPMN5IMrRggU9larol0oAPo1MXsXyIYvn2xlsPk46BXbfr3sEfF_BJQIwf0udqKxMmI4NwMkSCzoCC_by2tWgO-gxmM5XVrVNIUUiA6x-CyJa7t38" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80 pointer-events-none"></div>
            
            {/* Play Button Overlay */}
            {paused && (
                <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none animate-scale-in">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                        <span className="material-icons-round text-5xl text-white">play_arrow</span>
                    </div>
                </div>
            )}

            {/* Top Overlay Controls */}
            <div className="absolute top-14 left-0 w-full z-40 flex justify-center items-center gap-6 text-white/70 font-semibold text-base" onClick={(e) => e.stopPropagation()}>
              <button className="hover:text-white transition-colors">Following</button>
              <div className="w-[1px] h-4 bg-white/30"></div>
              <button className="text-white border-b-2 border-white pb-0.5">For You</button>
            </div>
            <button className="absolute top-14 right-4 z-40 p-2 bg-white/10 backdrop-blur-md rounded-full text-white flex items-center justify-center hover:bg-white/20 transition active:scale-95" onClick={(e) => e.stopPropagation()}>
              <span className="material-symbols-rounded">search</span>
            </button>

            {/* Right Action Bar */}
            <div className="absolute right-3 bottom-24 flex flex-col items-center gap-5 z-40 text-white" onClick={(e) => e.stopPropagation()}>
              <div className="flex flex-col items-center gap-1">
                <button 
                    onClick={handleLike}
                    className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center active:scale-75 transition hover:bg-white/20"
                >
                  <span className={`material-symbols-rounded text-3xl transition-colors ${liked ? 'filled text-pink-500 like-anim' : ''}`} style={liked ? {fontVariationSettings: "'FILL' 1"} : {}}>favorite</span>
                </button>
                <span className="text-xs font-medium">{liked ? '12.6K' : '12.5K'}</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <button className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center active:scale-95 transition hover:bg-white/20">
                  <span className="material-symbols-rounded text-3xl">chat_bubble</span>
                </button>
                <span className="text-xs font-medium">842</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <button 
                    onClick={() => setSaved(!saved)}
                    className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center active:scale-95 transition hover:bg-white/20"
                >
                  <span className={`material-symbols-rounded text-3xl ${saved ? 'text-yellow-400 filled' : ''}`} style={saved ? {fontVariationSettings: "'FILL' 1"} : {}}>bookmark</span>
                </button>
                <span className="text-xs font-medium">Save</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <button className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center active:scale-95 transition hover:bg-white/20">
                  <span className="material-symbols-rounded text-3xl">share</span>
                </button>
                <span className="text-xs font-medium">Share</span>
              </div>
              
              {/* Spinning Vinyl */}
              <div className={`mt-4 relative w-12 h-12 flex items-center justify-center ${paused ? '' : 'cursor-pointer'}`}>
                <div className={`absolute inset-0 bg-black rounded-full border-[3px] border-gray-800 ${paused ? '' : 'animate-spin-slow'}`}></div>
                <img alt="Sound cover" className={`w-7 h-7 rounded-full object-cover relative z-10 ${paused ? '' : 'animate-[spin_4s_linear_infinite]'}`} src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2yWsj795BSCOQHOkwZnv5lam0j2N52EFlRaxEcVxYXp_vKW3gjWdkXk9N_o_I6cTdpRovNZITmCWrcZXwJFNYihle7OD-WA-MLdomV7IxSRQPGX-GpOJ5h3sXk0pR4XWvxr3-heOvPNQVJpDuf9tD62s_zR2I8IABtgvDUTK0tYXqqdp2ah4tWN4gMKfMLQ52m4KRstdrY8VUunHShbd4LK9DcyOHvvcJxzKnvkFO6P1xjA4gUlk1bWJosPNufqUBxtOgO23_o_I" />
                <div className={`absolute -right-2 -top-4 text-xs text-white opacity-0 ${paused ? '' : 'animate-[music_2s_ease-out_infinite]'}`}>🎵</div>
                <div className={`absolute -right-4 -top-2 text-xs text-white opacity-0 ${paused ? '' : 'animate-[music_2s_ease-out_1s_infinite]'}`}>🎵</div>
              </div>
            </div>

            {/* Bottom Info Area */}
            <div className="absolute left-4 right-16 bottom-6 z-40 text-white flex flex-col gap-3" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center gap-2 self-start bg-black/30 backdrop-blur-md rounded-full pl-1 pr-3 py-1 border border-white/10 cursor-pointer hover:bg-black/50 transition">
                <img alt="User Avatar" className="w-8 h-8 rounded-full border border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0Rr8KrQPSjRpQzTETgrFEivaBciADmFNL_-mdpiIL0lGwfGynvPQTZLLKuYJw-MLzxAIvpnUgqD8C8SaUsAsUM6oauK8wyU9qoNW9P2NW_5WCQr9cgY-kMpMS2kmuhJZdWNbxDghX0aawMnTdQKTByq6sMKkgucZS-X89jF2nDtPenyU21l_cfMzb30614IXctrjWjSfbcDMnhNmwPc7_YQO8PQXbxTmn4XCysSJ2ya8VCyMDsSsuOXFDSdJ_8QOtvXy1JUmglbo" />
                <div className="flex flex-col leading-none">
                  <span className="text-sm font-semibold">DriftKing_99</span>
                </div>
                <button 
                    onClick={() => setFollowing(!following)}
                    className={`ml-1 text-xs font-bold px-3 py-1 rounded-full transition-all active:scale-95 ${following ? 'bg-white text-black' : 'bg-primary-ios text-white'}`}
                >
                  {following ? 'Following' : 'Follow'}
                </button>
              </div>
              <div className="pr-4">
                <p className="text-sm leading-snug line-clamp-2">
                  Practicing those corners on the new track! 🏎️💨 What do you think of this angle? #drift #racing #cars
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs opacity-90">
                <span className="material-symbols-rounded text-sm">music_note</span>
                <div className="w-48 overflow-hidden whitespace-nowrap">
                  <p className={`${paused ? '' : 'animate-marquee'} inline-block`}>Tokyo Drift (Fast & Furious) - Teriyaki Boyz • Original Audio</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Dummy Next Video */}
          <div className="w-full h-full relative snap-start shrink-0 bg-gray-800">
            <img alt="Camera lens close up" className="absolute inset-0 w-full h-full object-cover opacity-60" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_23D8NUvBWXcB91783yCf2kXkCdsoLZscURM9_A9HqH9F5kVlsem99CYMD5RZ7TRFZBKuSNJwsoMsKU4m7esb4WAE3JO1RmGwfyNj7OCDNEQ863y1zldmucQxZkUJAfAv7-BoZT_jETdbp7-Hz-k2q5eQckiCOoGI6jXGMPTkTHN9LOcBPZuaC9ERAXYvXodli7lUvts9ousAPwYUbYGR0iFXQFnCA0CSI9FeZ7Osctv2j-fCze2s65d8hQSR_8NhQRVPOpdsCuM" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-white font-bold text-xl">Loading next short...</span>
            </div>
          </div>
        </div>

        <BottomNav transparent />
      </div>
    </div>
  );
};

export default Shorts;