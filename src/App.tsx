import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { BottomNav } from './components/BottomNav';
import { HomeScreen } from './screens/HomeScreen';
import { SearchScreen } from './screens/SearchScreen';
import { DetailsScreen } from './screens/DetailsScreen';
import { MapViewScreen } from './screens/MapViewScreen';
import { SavedScreen } from './screens/SavedScreen';
import { AgencyDashboardScreen } from './screens/AgencyDashboardScreen';
import { BookingScreen } from './screens/BookingScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { Listing } from './types';

type Screen = 'home' | 'search' | 'details' | 'map' | 'saved' | 'agency' | 'booking' | 'notifications';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [prevScreen, setPrevScreen] = useState<Screen | null>(null);

  const navigateTo = (screen: Screen, listing: Listing | null = null) => {
    setPrevScreen(currentScreen);
    setCurrentScreen(screen);
    if (listing) setSelectedListing(listing);
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setCurrentScreen(tab as Screen);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return (
          <HomeScreen 
            onListingClick={(listing) => navigateTo('details', listing)} 
            onNotificationClick={() => navigateTo('notifications')}
          />
        );
      case 'search':
        return (
          <SearchScreen 
            onListingClick={(listing) => navigateTo('details', listing)}
            onMapToggle={() => navigateTo('map')}
          />
        );
      case 'details':
        return selectedListing ? (
          <DetailsScreen 
            listing={selectedListing} 
            onBack={() => setCurrentScreen(prevScreen || 'home')}
            onBook={(listing) => navigateTo('booking', listing)}
          />
        ) : null;
      case 'map':
        return (
          <MapViewScreen 
            onListingClick={(listing) => navigateTo('details', listing)}
            onBack={() => setCurrentScreen('search')}
          />
        );
      case 'saved':
        return (
          <SavedScreen 
            onListingClick={(listing) => navigateTo('details', listing)}
          />
        );
      case 'agency':
        return <AgencyDashboardScreen />;
      case 'booking':
        return selectedListing ? (
          <BookingScreen 
            listing={selectedListing}
            onBack={() => setCurrentScreen('details')}
            onConfirm={() => setCurrentScreen('home')}
          />
        ) : null;
      case 'notifications':
        return (
          <NotificationsScreen 
            onBack={() => setCurrentScreen('home')}
          />
        );
      default:
        return <HomeScreen onListingClick={(listing) => navigateTo('details', listing)} onNotificationClick={() => navigateTo('notifications')} />;
    }
  };

  // Hide bottom nav on certain screens for a more immersive feel
  const hideNav = ['details', 'map', 'booking', 'notifications'].includes(currentScreen);

  return (
    <div className="max-w-md mx-auto min-h-screen bg-urban-beige relative shadow-2xl overflow-x-hidden">
      <main className="min-h-screen">
        <AnimatePresence mode="wait">
          {renderScreen()}
        </AnimatePresence>
      </main>
      
      {!hideNav && (
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      )}
    </div>
  );
}
