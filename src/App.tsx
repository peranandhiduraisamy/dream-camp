/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  auth,
  ensureUserProfile,
  onAuthStateChanged,
  type User,
} from './firebase';
import type { ActivityName } from './data/campData';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header, type AppView } from './components/Header';
import { HomeView } from './components/HomeView';
import { RegistrationPage } from './components/RegistrationPage';
import { BookingsView } from './components/BookingsView';
import { Footer } from './components/Footer';

export default function App() {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [preselectedActivity, setPreselectedActivity] =
    useState<ActivityName | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
      if (firebaseUser) {
        ensureUserProfile(firebaseUser).catch((err) => {
          console.error('Profile sync failed:', err);
        });
      }
    });
    return unsubscribe;
  }, []);

  const navigateHome = (sectionId?: string) => {
    setCurrentView('home');
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateRegister = (activity?: ActivityName) => {
    setPreselectedActivity(activity ?? null);
    setCurrentView('register');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateBookings = () => {
    setCurrentView('bookings');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-[#F7F4EC] text-[#16241B]">
        <Header
          currentView={currentView}
          onNavigateHome={navigateHome}
          onNavigateRegister={() => navigateRegister()}
          onNavigateBookings={navigateBookings}
        />

        <main className="flex-1">
          {currentView === 'home' && (
            <HomeView onNavigateRegister={navigateRegister} />
          )}
          {currentView === 'register' && (
            <RegistrationPage
              user={user}
              preselectedActivity={preselectedActivity}
              onBackHome={() => navigateHome()}
              onNavigateBookings={navigateBookings}
            />
          )}
          {currentView === 'bookings' && (
            <BookingsView
              authReady={authReady}
              user={user}
              onNavigateRegister={() => navigateRegister()}
            />
          )}
        </main>

        <Footer
          onNavigateHome={navigateHome}
          onNavigateRegister={() => navigateRegister()}
          onNavigateBookings={navigateBookings}
        />
      </div>
    </ErrorBoundary>
  );
}
