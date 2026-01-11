import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './screens/Home';
import { PetDetails } from './screens/PetDetails';
import { AdoptionForm } from './screens/AdoptionForm';
import { Messages } from './screens/Messages';
import { Login } from './screens/Login';
import { Profile } from './screens/Profile';
import { AuthProvider } from './src/context/AuthContext';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <HashRouter>
        <div className="bg-gray-100 min-h-screen flex justify-center">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/pet/:id" element={<PetDetails />} />
            <Route path="/apply/:id" element={<AdoptionForm />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </HashRouter>
    </AuthProvider>
  );
};

export default App;