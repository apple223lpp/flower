import React from 'react';
import { useNavigate } from 'react-router-dom';
import StatusBar from '../components/StatusBar';

const Login: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col relative overflow-hidden transition-colors duration-300">
      {/* Background Gradients */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,rgba(79,70,229,0.15)_0%,transparent_40%)] animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_bottom_right,rgba(236,72,153,0.1)_0%,transparent_40%)] animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      <StatusBar />

      <div className="relative z-10 px-4 py-2 flex items-center opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <button className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-text-secondary-light dark:text-text-secondary-dark active:scale-95 transform duration-200">
          <i className="fas fa-chevron-left text-xl"></i>
        </button>
      </div>

      <main className="relative z-10 flex-1 flex flex-col px-6 pt-8 pb-10 max-w-md mx-auto w-full justify-between">
        <div className="flex flex-col items-center">
          <div className="mb-10 text-center opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="w-24 h-24 mx-auto mb-4 relative flex items-center justify-center bg-gradient-to-br from-indigo-100 to-pink-100 dark:from-indigo-900/30 dark:to-pink-900/30 rounded-3xl shadow-soft transform transition-transform hover:scale-105 duration-300">
              <span className="text-5xl drop-shadow-sm">🌸</span>
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary rounded-full border-4 border-background-light dark:border-background-dark animate-bounce"></div>
            </div>
            <h1 className="text-4xl font-bold tracking-tight mb-2 bg-clip-text text-transparent bg-gradient-to-br from-[#4F46E5] to-[#EC4899]">
              Flower
            </h1>
            <p className="text-text-secondary-light dark:text-text-secondary-dark text-sm font-medium">Connect naturally.</p>
          </div>

          <div className="w-full mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <h2 className="text-2xl font-bold mb-3">Create an account or log in</h2>
            <p className="text-text-secondary-light dark:text-text-secondary-dark leading-relaxed">
              Flower brings your digital life together. Join our community to start sharing moments.
            </p>
          </div>

          <div className="w-full space-y-4 mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div>
              <label className="block text-sm font-semibold mb-2 ml-1 text-text-light dark:text-text-dark" htmlFor="email">Email</label>
              <input 
                className="w-full px-4 py-4 rounded-2xl bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all placeholder-gray-400 dark:placeholder-gray-600 shadow-sm text-base focus:shadow-lg focus:-translate-y-0.5" 
                id="email" 
                placeholder="Enter your email address" 
                type="email"
              />
            </div>
          </div>

          <div className="w-full flex items-center gap-4 mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <div className="h-px flex-1 bg-gray-200 dark:bg-gray-800"></div>
            <span className="text-xs font-semibold text-text-secondary-light dark:text-text-secondary-dark uppercase tracking-wider">OR</span>
            <div className="h-px flex-1 bg-gray-200 dark:bg-gray-800"></div>
          </div>

          <div className="w-full space-y-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <button className="w-full flex items-center justify-center gap-3 bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-text-light dark:text-text-dark font-semibold py-4 rounded-2xl transition-all shadow-sm active:scale-[0.98] hover:shadow-md">
              <img alt="Google Logo" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDr2n6iiYaCHZCVI9LSsggQGhsC7IJE2XZEID01r-Hc-PzAT_kOZ32se2O-DEZHC9qBKUbmF2K_Fo_dSurj5HSoZA1UaZ6Y_2b5xl7n7Hlkdrf2CqsOZvqZYovVot7bkZvLBOn8hE3tPXdnPYOgoKX7z_CJ2kvQggnOLH7i4CXR0iDrSjlYfqkO8rKiRCZ7gtzwKCw17_bnr0K33u-j7Wfkq21OEmtpiFIh0nlxzGA2KfMO0S4wKxY91YSaA-gxbFMmXOAJyKvj9DE"/>
              Continue with Google
            </button>
            <button className="w-full flex items-center justify-center gap-3 bg-surface-light dark:bg-surface-dark border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-text-light dark:text-text-dark font-semibold py-4 rounded-2xl transition-all shadow-sm active:scale-[0.98] hover:shadow-md">
              <i className="fab fa-apple text-xl"></i>
              Continue with Apple
            </button>
          </div>
        </div>

        <div className="mt-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
          <button 
            onClick={() => navigate('/messages')} 
            className="w-full bg-primary hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-indigo-500/30 transition-all active:scale-[0.98] hover:scale-[1.02] text-lg relative overflow-hidden group"
          >
            <span className="relative z-10">Continue</span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>
          <p className="text-center text-xs text-text-secondary-light dark:text-text-secondary-dark mt-6 px-4 leading-normal">
            By continuing, you agree to Flower's 
            <a className="text-primary hover:underline mx-1 cursor-pointer" href="#">Terms of Service</a> 
            and acknowledge you've read our 
            <a className="text-primary hover:underline ml-1 cursor-pointer" href="#">Privacy Policy</a>.
          </p>
        </div>
      </main>

      <div className="relative z-10 w-full flex justify-center pb-2 pt-4">
        <div className="w-32 h-1.5 bg-black dark:bg-white rounded-full opacity-20"></div>
      </div>
    </div>
  );
};

export default Login;