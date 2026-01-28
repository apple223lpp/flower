import React, { useState } from 'react';
import StatusBar from '../components/StatusBar';
import BottomNav from '../components/BottomNav';

const Feeds: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

  const toggleLike = (id: string) => {
    const newSet = new Set(likedPosts);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setLikedPosts(newSet);
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen text-text-light dark:text-text-dark flex flex-col relative overflow-hidden pb-24 md:pb-0 md:pl-24 font-display">
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[100%] h-[60%] rounded-full bg-purple-300 dark:bg-purple-900/40 blur-[100px] opacity-60 animate-pulse-slow"></div>
        <div className="absolute top-[10%] -right-[10%] w-[80%] h-[50%] rounded-full bg-blue-300 dark:bg-blue-900/40 blur-[100px] opacity-60 animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-[20%] left-[20%] w-[70%] h-[60%] rounded-full bg-pink-200 dark:bg-pink-900/30 blur-[120px] opacity-50 animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="md:hidden">
         <StatusBar />
      </div>

      <div className="relative z-20 px-4 pt-2 pb-4 md:pt-8 max-w-5xl mx-auto w-full">
        <div className="flex items-center justify-between mb-4">
          <div className="flex space-x-6">
            <button className="text-2xl font-bold text-gray-900 dark:text-white relative group">
              Trending
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-primary-ios rounded-full transition-all duration-300 group-hover:w-full group-hover:h-1 group-hover:rounded-full"></span>
            </button>
            <button className="text-2xl font-bold text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
              My Feed
            </button>
          </div>
          <button className="p-2 bg-white/50 dark:bg-gray-800/50 backdrop-blur-xl rounded-full shadow-sm hover:scale-110 active:scale-95 transition-all">
            <span className="material-icons-round text-gray-700 dark:text-gray-200">search</span>
          </button>
        </div>
        <div className="flex space-x-3 overflow-x-auto no-scrollbar pb-2">
          {['All', 'Art', 'Music', 'Travel', 'Gaming'].map((item) => (
             <button 
                key={item} 
                onClick={() => setActiveCategory(item)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 active:scale-95
                  ${activeCategory === item 
                    ? 'bg-primary-ios text-white shadow-lg shadow-blue-500/30 border-transparent scale-105' 
                    : 'bg-white/60 dark:bg-gray-800/60 backdrop-blur-md text-gray-700 dark:text-gray-200 border-white/20 dark:border-gray-700 hover:bg-white dark:hover:bg-gray-700'}`
                  }
             >
                {item === 'Art' ? '🎨' : item === 'Music' ? '🎵' : item === 'Travel' ? '✈️' : item === 'Gaming' ? '🎮' : ''} {item}
             </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar relative z-10 px-4 pb-24 md:pb-6 space-y-6 max-w-5xl mx-auto w-full">
        <div className="relative w-full h-80 md:h-[450px] rounded-3xl overflow-hidden shadow-2xl group cursor-pointer opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <img alt="Abstract fluid art background" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-active:scale-100" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2pspzJH8Mmlu9pJFfOEt_HE3EIrjsFrrNB7T68XPXaujOAfcjlAr8GwPPJ4Ke69g2A3Vcf6x3Xr-VJhzsGbI1FWDza7MsUfjNx-RSnWrDvwuSYTJQPFl5F4bxE7HVCw0rB_mibDrDAerT_Wwbg78lTdjTqYw8vil4_-QRhnHwF1JfBj8v4Ag3PCmFUlGds4OdkfdrngZm5_3xxdy6c71m7mv4Bynij2mDm-OdoEOS_4CcdEIkfQhDt4wbymzHG2T6XuZuH53qZiM" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          <div className="absolute top-4 right-4">
            <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold text-white border border-white/10 shadow-sm">Featured</span>
          </div>
          <div className="absolute bottom-6 left-6 right-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <div className="flex items-center space-x-2 mb-2">
              <img alt="User avatar" className="w-8 h-8 rounded-full border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDL7VaabkpubseUuY5TN17xKBDZuzEo1wXi9ZZJ48ctI7lq2JCz440lj_MIRvtFq4oYop5qkYrcYEBqFKwxvEb1rp-LkP2hxtGqrwUA3Rajhq9oGNkRd-YwWrb4OtOvHSFo-JN1twiWVhXGvhM1GSsUMzEfP4_m1-2TTboReQEabs7TRNLY7LUumL_Q8VYuMpfWDuA_zWOrUwvFU-V8ZQhYtbXau5Wnc-UsqYQ795AWwoHpQmAZQMQX_gqwzZwp-S5KQee366AF88U" />
              <span className="text-white text-sm font-medium">@creative_soul</span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2 leading-tight">Exploring the depths of digital fluid art aesthetics</h2>
            <div className="flex items-center text-white/80 text-xs space-x-4">
              <button 
                onClick={(e) => { e.stopPropagation(); toggleLike('featured'); }}
                className="flex items-center hover:text-white transition-colors active:scale-95"
              >
                <span className={`material-icons-round text-sm mr-1 ${likedPosts.has('featured') ? 'text-red-500 like-anim' : ''}`}>
                  {likedPosts.has('featured') ? 'favorite' : 'favorite_border'}
                </span> 
                {likedPosts.has('featured') ? '2.5k' : '2.4k'}
              </button>
              <span className="flex items-center"><span className="material-icons-round text-sm mr-1">chat_bubble</span> 142</span>
            </div>
          </div>
        </div>

        <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex justify-between items-end mb-3 px-1">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Topics you digg</h3>
            <a className="text-primary-ios text-sm font-medium hover:underline" href="#">See all</a>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
                {icon: '🍕', name: '/food', count: '12k', color: 'bg-orange-100 dark:bg-orange-900/50'},
                {icon: '🌌', name: '/science', count: '8.5k', color: 'bg-blue-100 dark:bg-blue-900/50'},
                {icon: '🌿', name: '/nature', count: '24k', color: 'bg-green-100 dark:bg-green-900/50'},
                {icon: '🎬', name: '/movies', count: '18k', color: 'bg-purple-100 dark:bg-purple-900/50'}
            ].map((topic, i) => (
              <div 
                key={topic.name} 
                className="p-4 bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-gray-700 shadow-sm flex items-center space-x-3 hover:bg-white dark:hover:bg-gray-800 transition-all cursor-pointer hover:shadow-md hover:-translate-y-1 active:scale-98"
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                <div className={`w-10 h-10 rounded-full ${topic.color} flex items-center justify-center text-xl`}>{topic.icon}</div>
                <div>
                  <p className="font-bold text-gray-900 dark:text-white text-sm">{topic.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{topic.count} posts</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl rounded-3xl p-4 shadow-sm border border-white/40 dark:border-gray-700 opacity-0 animate-fade-in-up hover:bg-white dark:hover:bg-gray-800 transition-colors" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-300 font-bold text-xs">TN</div>
              <div>
                <p className="text-sm font-bold text-gray-900 dark:text-white">Tech News</p>
                <p className="text-xs text-gray-500">2h ago • /technology</p>
              </div>
            </div>
            <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
              <span className="material-icons-round text-xl">more_horiz</span>
            </button>
          </div>
          <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2 leading-snug">
            Open Source Alternatives taking over the creative industry
          </h4>
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
            More designers are switching to open source tools like Blender and Krita as subscription models become increasingly expensive for freelancers.
          </p>
          <div className="relative h-48 md:h-80 rounded-2xl overflow-hidden mb-4 group">
            <img alt="Technology illustration" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEkabZICLq6_ii6SNnMcg42z2dt8AUvZYzyUAzgnzvTHLhLuLNt3UhcWkROYArLTbQmWzFIGp0wpQgNwf_9JtEhKbYDjlyTftLoSTNfXduuF18nMocATXB4GlFnMQWInl2KI6BGeaM8ls4bLL3UY4FM49qE4ExL9sO7sdO_9A1iKraCqd30Ibu9jOMF407ew-gOL0Lhqi5DQ7QZDGAUl3_arFGkl6BCdvk6s3tDyMIJGDZNHMe5vQdBrzOkj3RPKgilHWf_w_CGtc" />
          </div>
          <div className="flex items-center justify-between px-1">
            <div className="flex space-x-4">
              <button className="flex items-center space-x-1 text-gray-500 dark:text-gray-400 hover:text-primary-ios transition-colors group">
                <span className="material-icons-round text-lg group-active:scale-125 transition-transform">arrow_upward</span>
                <span className="text-xs font-semibold">432</span>
              </button>
              <button className="flex items-center space-x-1 text-gray-500 dark:text-gray-400 hover:text-blue-400 transition-colors group">
                <span className="material-icons-round text-lg group-active:scale-125 transition-transform">chat_bubble_outline</span>
                <span className="text-xs font-semibold">28</span>
              </button>
              <button className="flex items-center space-x-1 text-gray-500 dark:text-gray-400 hover:text-green-400 transition-colors group">
                <span className="material-icons-round text-lg group-active:scale-125 transition-transform">share</span>
              </button>
            </div>
            <button 
                onClick={() => toggleLike('tech')}
                className={`transition-colors active:scale-125 ${likedPosts.has('tech') ? 'text-yellow-500' : 'text-gray-400 hover:text-yellow-500'}`}
            >
              <span className="material-icons-round text-lg">{likedPosts.has('tech') ? 'bookmark' : 'bookmark_border'}</span>
            </button>
          </div>
        </div>
      </div>
      
      <BottomNav transparent />
    </div>
  );
};

export default Feeds;