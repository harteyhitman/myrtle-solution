// src/app/page.tsx
'use client';

import { useState, useEffect } from 'react';
import PreloadScreen from '../components/PreloadScreen/PreloadScreen';
import Navbar from '../components/Navbar/Navbar';
import styles from './page.module.scss';
import HomePage from '../homepage/homepage';
import Footer from '../components/Footer/Footer';

const PRELOAD_STORAGE_KEY = 'myrtle_preload_shown';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  useEffect(() => {
    localStorage.removeItem(PRELOAD_STORAGE_KEY);
    if (sessionStorage.getItem(PRELOAD_STORAGE_KEY)) return;
    sessionStorage.setItem(PRELOAD_STORAGE_KEY, 'true');
    setIsLoading(true);
  }, []);

  return (
    <>
      {/* Preloader at the root level - outside main content */}
      {isLoading && (
        <PreloadScreen 
          onLoadingComplete={handleLoadingComplete} 
          duration={4000}
        />
      )}
      
      {/* Main content - only show when not loading */}
      {!isLoading && (
        <main className={styles.main}>
          <div className={styles.content}>
            <div className={styles.homepage}>
              <Navbar />
              <HomePage />
              <Footer />
            </div>
          </div>
        </main>
      )}
    </>
  );
}