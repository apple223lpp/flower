import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Messages from './pages/Messages';
import Calls from './pages/Calls';
import Feeds from './pages/Feeds';
import Wallet from './pages/Wallet';
import Shorts from './pages/Shorts';
import Chat from './pages/Chat'; 

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/chat/:id" element={<Chat />} />
        <Route path="/calls" element={<Calls />} />
        <Route path="/feeds" element={<Feeds />} />
        <Route path="/wallet" element={<Wallet />} />
        <Route path="/shorts" element={<Shorts />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;