import React, { useState } from 'react';
import StatusBar from '../components/StatusBar';
import BottomNav from '../components/BottomNav';
import { useNavigate } from 'react-router-dom';
import { Message } from '../types';

const messagesData: Message[] = [
  { id: 1, name: "Bark & Meow Universe 🦴", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBT8AZC23ASXzyxzsXCAcUH_OubnS-oqC_56lULFaXHcwc3pIeHtKucRWfpbqa6pLkIeB2bfY3gYhPC9YhVMGDTdlMcZO7GkjvEzPsfEfnnizaa0VPehkJFv3eGl0UfW16M1XPotp857y9sMVpK7CZJbGMEJ-U5owqmWYq0yG-JJB0bWmzjd7tRYV3LmOZcFBRUoHyXcS2mDdXHo60xntwixIQEdufbQqMHre0kHKpGMxRJ42PJds7rUMFC297LIm-dnq80IB3ymXY", time: "10:12", msg: "Nickname: I'm currently preparing the budget proposal...", icon: "pie_chart", group: true },
  { id: 2, name: "Morgan🧃", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDo33-mVv6fhEdo0yqJnuojvAt60h-LI4G5gZeCvyH40heiGo4DUc1aVTTJtrjB62o2qDAkAt99nQa9cqU58U-u2iPtjlnndd41k2ATp2i1nzP9gU6LkEfBPJLOm5QVHS-tQ2wsnBJBXtEUWIXFLPFgRWnpdHJuktpKDGn6jR5MlBwjtkpXKt8LxQuGX0eXJ-TT5BJM1hmP6C5gV0XL82IArUCO6cY3J9xJtuxDgLc-nf7l4g9ufeBZLSWu52sxa_ANdGtabTtpqQI", wave: true },
  { id: 3, name: "Sophia Wilson", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAbynmc4a8XblpsR_0o9M1_imt1X3KNpW3qkHgY0NL01s3-aJTN0N632sVjIxqNKU4E-GzceCVq62IGZGqAxg9gDDVArkM5OC-MymRKDvHEFapCAKqfDlnILYwURmsP2_2ssV_5XWthdjj0p6zVL_5oi6XjIkrEC1Oc93lDjgjMoLOnYS0hiD_zojEnc-ojTfdoqafw4AcB1eEiTo-BndLMRywvVaM9kHbrA65sSptO5V51ZliYthJ11Q-XZhWYrzc38BrVLVYPBoA", time: "10:12", msg: "This is a sample", badge: "99+", muted: true },
  { id: 4, name: "WanderlustTraveler ✈️", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAk4ZRqWsSnB1HNnJWqfGVNfw4sUlmVz0XPkb9xl7J4Mr9uaY_gKtGVeyNeDPh6Mm3ujaINHRwYy9fL6KKD3tU43I7n_qCO1zUHXeO53GWx9fWFXUbPgjaZ_z3AkZnKeAY5O1aHmZnbb7NCOz8kgxK3sFHY-Nk33Y-Iv-Z-z4wlFK9wSM7oB9h8i0e2vUB5tAuyFM-4KGc-_fK1nUimVoac61kfQe8xFbYGbggiYEmViPPA_WSz3DWdfJf8QQNYqcFgaZsjRBRdaME", time: "10:12", subUser: "Bandit", msg: "zzz... wake me up when it's bandana or b...", group: true, mention: true },
  { id: 5, name: "Morgan🧃", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDmNhGMvKe2x6lxN_pHPsFxDyEFmYUhBzVwj-d65rw5k5w6JKb0B68lZA4rftBHj4sdiScDE-XDRFBgYnl25d4T43jRWMiCIwVfjtENa_NiS_DzHow5gi1Tc-v4dCwM2xxPnngN_v8qA4GjTQ4sol2KGFzDFgioh55HQy7x1PccpsVenyMXUTmHxCn1izig1T8Z7zkQ_yPhYM6oMwKWjugCa3jjkmYSxpMwwif0mAaQyokhxbhlPjgyIIW-YdCCgPmZWp7ycvpoep8", time: "10:12", msg: "Everyday moments become memories", sent: true },
  { id: 6, name: "Bark & Meow Universe 🦴", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAaAgFG8sDo6GGJzDwiumNUOEVxYhvyqTI0fexdj-iq_7ueQ9RwBOO5yV9imQz48bptcXqRYh7xEcTGon4YdZFTiANELLZ9d5oB1wpaVie68-uH4YPuEu6ny-zQFoB9jnGR5FDLXLKOkIbXKcqz9QG0rRjx_BqVhCPisXMsuIrQVBuca2-oxQUeNd8HMraz8r9AJMUVEuNAu8Sx455StWpHvuprGmE82hhFOQD4Dj4IxRCBJo6-nr7Ro1YS2zen-KokiQV0a-qrvwY", time: "10:12", subUser: "Bandit", msg: "zzz... wake me up when it's bandana or b...", group: true, badge: "99+" },
  { id: 7, name: "James Jackson", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDrnITVGRlb9BTUbtwdz_Ee8fTa9wWbirbKGmrxUTMjKuVAfuHGhwMMp7euWyl17zHgIfewWLPljkHanDlvuT6BGX52DT7gkYm1FJ0LkIHaAejtiRm-sgGJcm1LFC3dpJ0bBp30g3YzUi86shQCVjrGfqR6o5hcvkw_3yziXAJoxanwNgld0mku087ZEr_QGEMcSRFLzPpNohEtUu90DKxrlxflfv3vZD-S7DXrQjq-c-C2CK6rik7QQ8qFto7RLV73MOyvfWBgQb4", time: "10:12", msg: "Everyday moments become memories", sent: true },
  { id: 8, name: "BraveBird", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAEJ6ANQuKki6F48_xl9uRJRvhFdoTYrEkszdLdKBmMf7rS8piAmg0Qz7_tmKSQcCDOvRSofgGhcbDFo1sw5YuW0LExfjrjwGKxizRnjKYZdWeKf9rFd9H-0asyGeEEdgq7L7-DDSOPUEbGhOFUEaUxl2-uG5AIKoBt8dJXe1F0qp-6BBPf9safVrNulW1v9enxyPKOaTFgedBJstvEe97sOMMEo6oFxqNfwIbj8A5TCXZBDp0lzUs0L8Bu-j_dUqwfIB0j0LYRnsk", time: "10:12", isCall: true, msg: "[Voice Call] Call ended: 6s" },
];

const Messages: React.FC = () => {
  const navigate = useNavigate();
  const [wavedUsers, setWavedUsers] = useState<Set<number>>(new Set());

  const handleWave = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    const newSet = new Set(wavedUsers);
    newSet.add(id);
    setWavedUsers(newSet);
  };

  const handleChatClick = (id: number) => {
    navigate(`/chat/${id}`);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen text-text-light dark:text-text-dark flex flex-col pb-24 md:pb-0 md:pl-24 transition-all duration-300">
      <div className="fixed top-0 w-full h-12 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md z-40 transition-colors duration-300 md:pl-24">
        <StatusBar />
      </div>

      <main className="pt-16 px-4 flex-1 max-w-4xl mx-auto w-full">
        <header className="flex items-center justify-between mb-6 opacity-0 animate-fade-in-up">
          <div className="flex items-center space-x-3">
            <div className="relative group cursor-pointer">
              <img alt="User Avatar" className="w-10 h-10 rounded-full object-cover ring-2 ring-white dark:ring-black transition-transform duration-300 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkTxBQlX59TaiazXUe5S_S9zTFZAr94ajZb06bfIRQPKJxG0Jh_I_bRgXeyY-2aTLngmn-mN-Wpy9IrK47DBmtszo0luVs5dLb5ob5MoD_3AYizhzVg-HKQ0E9t96RBo2-Ni6UGzxNFA7REgnaNDq23tCnJC3ZdXPZfQbxFWmWNpgAmuRqnr_0C6ft4kXwNILb-fuPBe_CAk6NhfHjeLoxMrutrkDAPzZrECeMQwCL84lRdgpqI6QYhij5gdxoaieZ9AbcoWDnoRA" />
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white dark:border-black rounded-full animate-pulse"></span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Olivia🍊</h1>
          </div>
          <button className="w-10 h-10 rounded-full bg-surface-light dark:bg-surface-dark flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-800 transition-all active:rotate-90">
            <span className="material-icons-round text-text-light dark:text-text-dark">more_horiz</span>
          </button>
        </header>

        <div className="space-y-1">
          {messagesData.map((msg, index) => (
            <div 
              key={msg.id} 
              onClick={() => handleChatClick(msg.id)}
              className="group flex items-center p-3 -mx-3 rounded-2xl hover:bg-white dark:hover:bg-surface-dark/50 active:bg-gray-100 dark:active:bg-surface-dark transition-all duration-200 cursor-pointer opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${0.1 + (index * 0.05)}s` }}
            >
              <div className="relative flex-shrink-0 mr-4">
                <img alt={msg.name} className="w-14 h-14 rounded-full object-cover transform transition-transform group-hover:scale-105" src={msg.img} />
                {!msg.wave && (
                  <div className="absolute -bottom-1 -right-1 bg-surface-light dark:bg-background-dark rounded-full p-0.5">
                    <div className="bg-gray-800 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-sm">1w</div>
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-0.5">
                  <h3 className="font-semibold text-base truncate pr-2 flex items-center group-hover:text-primary-ios transition-colors">
                    {msg.group && <span className="material-icons-round text-green-500 text-sm mr-1">groups</span>}
                    {msg.name}
                  </h3>
                  {!msg.wave && (
                    <span className="text-xs text-text-secondary-light dark:text-text-secondary-dark whitespace-nowrap flex items-center">
                       {msg.muted && <span className="material-icons-round text-[14px] mr-1">notifications_off</span>}
                      {msg.time}
                    </span>
                  )}
                </div>
                {msg.wave ? (
                  <div className="flex justify-end">
                    <button 
                      onClick={(e) => handleWave(e, msg.id)}
                      className={`px-4 py-1.5 rounded-full text-sm font-medium flex items-center transition-all shadow-sm active:scale-95 ${
                        wavedUsers.has(msg.id) 
                        ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' 
                        : 'bg-surface-light dark:bg-surface-dark hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}
                    >
                      {wavedUsers.has(msg.id) ? '👋 Waved' : '👋 Wave'}
                    </button>
                  </div>
                ) : (
                  <div className="flex justify-between items-center">
                    <div className="min-w-0 flex-1">
                      {msg.subUser && <p className="text-sm font-medium truncate">{msg.subUser}</p>}
                      <p className="text-sm text-text-secondary-light dark:text-text-secondary-dark truncate pr-4 group-hover:text-text-light dark:group-hover:text-gray-300 transition-colors">
                        {msg.msg}
                      </p>
                    </div>
                    <div className="flex flex-col items-end space-y-1 ml-2">
                      <div className="flex space-x-1 items-center">
                        {msg.icon && <span className="material-icons-round text-green-500 text-sm">{msg.icon}</span>}
                        {msg.sent && <span className="material-icons-round text-gray-400 text-[16px]">done_all</span>}
                        {msg.mention && (
                          <div className="flex space-x-1">
                             <span className="bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-300 text-[10px] font-bold px-1.5 py-0.5 rounded-full">@</span>
                             <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full animate-pulse">2</span>
                          </div>
                        )}
                        {msg.badge && <span className="bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-[10px] font-bold px-1.5 py-0.5 rounded-full">{msg.badge}</span>}
                        {msg.badge === "99+" && msg.group && !msg.mention && <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">99+</span>}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
      <BottomNav />
    </div>
  );
};

export default Messages;