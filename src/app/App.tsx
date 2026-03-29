import { useState, useEffect } from 'react';
import { RouterProvider } from 'react-router';
import { LoadingScreen } from './components/LoadingScreen';
import { router } from './routes';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  // Add smooth scroll behavior
  useEffect(() => {
    if (!isLoading) {
      document.documentElement.style.scrollBehavior = 'smooth';
    }
  }, [isLoading]);

  return (
    <>
      {isLoading && <LoadingScreen onLoadingComplete={handleLoadingComplete} />}
      
      {!isLoading && <RouterProvider router={router} />}
    </>
  );
}