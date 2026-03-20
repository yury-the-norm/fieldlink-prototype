import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import GateScreen from './screens/GateScreen';
import DashboardScreen from './screens/DashboardScreen';
import { ChecklistsScreen, ReportsScreen } from './screens/PlaceholderScreens';
import './index.css';

const SCREENS = {
  dashboard: DashboardScreen,
  checklists: ChecklistsScreen,
  reports: ReportsScreen,
};

function TabletFrame({ children }) {
  return (
    <div className="presentation-bg">
      <div className="tablet-frame">{children}</div>
    </div>
  );
}

export default function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const ActiveScreen = SCREENS[activeScreen] || DashboardScreen;

  return (
    <TabletFrame>
      <AnimatePresence mode="wait">
        {!authenticated ? (
          <GateScreen key="gate" onSuccess={() => setAuthenticated(true)} />
        ) : (
          <ActiveScreen key={activeScreen} activeScreen={activeScreen} onNavigate={setActiveScreen} />
        )}
      </AnimatePresence>
    </TabletFrame>
  );
}
