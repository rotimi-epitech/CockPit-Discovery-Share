
import React, { useState } from 'react';
import { VehicleProvider } from './context/VehicleContext';
import Layout from './components/Layout';
import MobileApp from './views/MobileApp';
import Cockpit from './views/Cockpit';
import OemAdmin from './views/OemAdmin';

const AppContent: React.FC = () => {
  const [activeView, setActiveView] = useState<'mobile' | 'cockpit' | 'admin'>('cockpit');

  const renderView = () => {
    switch (activeView) {
      case 'mobile':
        return <MobileApp />;
      case 'cockpit':
        return <Cockpit />;
      case 'admin':
        return <OemAdmin />;
      default:
        return <Cockpit />;
    }
  };

  return (
    <Layout activeView={activeView} setActiveView={setActiveView}>
      {renderView()}
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <VehicleProvider>
      <AppContent />
    </VehicleProvider>
  );
};

export default App;
