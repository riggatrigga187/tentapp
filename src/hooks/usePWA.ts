import { useState, useEffect } from 'react';

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export const usePWA = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);
  const [installInstructions, setInstallInstructions] = useState<string | null>(null);

  useEffect(() => {
    // Check if app is already installed
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches ||
                        window.matchMedia('(display-mode: fullscreen)').matches ||
                        window.matchMedia('(display-mode: minimal-ui)').matches;
    const isInWebAppiOS = (window.navigator as any).standalone === true;
    const isAndroidApp = window.document.referrer.includes('android-app://');
    
    setIsInstalled(isStandalone || isInWebAppiOS || isAndroidApp);

    // Listen for beforeinstallprompt event (Android Chrome)
    const handleBeforeInstallPrompt = (e: Event) => {
      console.log('beforeinstallprompt event fired');
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setIsInstallable(true);
      
      // Show install prompt after a short delay
      setTimeout(() => {
        setShowInstallPrompt(true);
      }, 2000);
    };

    // Listen for app installed event
    const handleAppInstalled = () => {
      console.log('App was installed');
      setIsInstalled(true);
      setIsInstallable(false);
      setDeferredPrompt(null);
      setShowInstallPrompt(false);
      setInstallInstructions(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    // Detect device and browser capabilities
    const isAndroid = /Android/i.test(navigator.userAgent);
    const isChrome = /Chrome/i.test(navigator.userAgent) && !/Edge/i.test(navigator.userAgent);
    const isFirefox = /Firefox/i.test(navigator.userAgent);
    const isSamsung = /SamsungBrowser/i.test(navigator.userAgent);
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    const isSafari = /Safari/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent);

    // Set appropriate install instructions based on browser/device
    if (!isStandalone && !isInWebAppiOS && !isAndroidApp) {
      if (isIOS && isSafari) {
        setIsInstallable(true);
        setInstallInstructions('To install on iOS Safari:\n1. Tap the Share button (square with arrow)\n2. Scroll down and tap "Add to Home Screen"\n3. Tap "Add" to confirm');
      } else if (isAndroid && isChrome) {
        setIsInstallable(true);
        setInstallInstructions('To install on Android Chrome:\n1. Tap the menu (⋮) in the top right\n2. Select "Add to Home screen"\n3. Tap "Add" to confirm');
      } else if (isAndroid && isFirefox) {
        setIsInstallable(true);
        setInstallInstructions('To install on Firefox:\n1. Tap the menu (⋮) in the top right\n2. Select "Install"\n3. Tap "Add" to confirm');
      } else if (isAndroid && isSamsung) {
        setIsInstallable(true);
        setInstallInstructions('To install on Samsung Internet:\n1. Tap the menu (≡) at the bottom\n2. Select "Add page to"\n3. Choose "Home screen"');
      } else {
        setIsInstallable(true);
        setInstallInstructions('To install this app:\n1. Look for an install icon in your browser\n2. Or check your browser menu for "Install" or "Add to Home Screen"');
      }
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const installApp = async () => {
    console.log('Install app clicked');
    
    // Handle iOS Safari manually
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    const isSafari = /Safari/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent);
    
    if (isIOS && isSafari) {
      alert('To install this app on iOS:\n\n1. Tap the Share button (□↗) at the bottom of the screen\n2. Scroll down and tap "Add to Home Screen"\n3. Tap "Add" to confirm\n\nThe app will then appear on your home screen!');
      return;
    }
    
    // Handle Android with deferred prompt
    if (deferredPrompt) {
      console.log('Using deferred prompt');
      try {
        await deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        console.log('User choice:', outcome);
        
        if (outcome === 'accepted') {
          console.log('User accepted the install prompt');
          setDeferredPrompt(null);
          setIsInstallable(false);
          setShowInstallPrompt(false);
          setInstallInstructions(null);
        } else {
          console.log('User dismissed the install prompt');
        }
      } catch (error) {
        console.error('Error during installation:', error);
        // Fallback to manual instructions
        showManualInstructions();
      }
    } else {
      // No deferred prompt available, show manual instructions
      console.log('No deferred prompt available, showing manual instructions');
      showManualInstructions();
    }
  };

  const showManualInstructions = () => {
    const isAndroid = /Android/i.test(navigator.userAgent);
    const isChrome = /Chrome/i.test(navigator.userAgent);
    const isFirefox = /Firefox/i.test(navigator.userAgent);
    const isSamsung = /SamsungBrowser/i.test(navigator.userAgent);

    let instructions = '';
    
    if (isAndroid && isChrome) {
      instructions = 'To install on Android Chrome:\n\n1. Tap the menu (⋮) in the top right corner\n2. Look for "Add to Home screen" or "Install app"\n3. Tap it and then tap "Add"\n\nThe app will be added to your home screen!';
    } else if (isAndroid && isFirefox) {
      instructions = 'To install on Firefox:\n\n1. Tap the menu (⋮) in the top right\n2. Select "Install"\n3. Tap "Add" to confirm\n\nThe app will be added to your home screen!';
    } else if (isAndroid && isSamsung) {
      instructions = 'To install on Samsung Internet:\n\n1. Tap the menu (≡) at the bottom\n2. Select "Add page to"\n3. Choose "Home screen"\n\nThe app will be added to your home screen!';
    } else {
      instructions = 'To install this app:\n\n1. Look for an install icon in your browser address bar\n2. Or check your browser menu for "Install" or "Add to Home Screen"\n3. Follow the prompts to add it to your device\n\nOnce installed, you can use the app offline!';
    }
    
    alert(instructions);
  };

  // Debug function to check PWA status
  const debugPWAStatus = () => {
    console.log('=== PWA Debug Info ===');
    console.log('- isInstalled:', isInstalled);
    console.log('- isInstallable:', isInstallable);
    console.log('- deferredPrompt:', !!deferredPrompt);
    console.log('- showInstallPrompt:', showInstallPrompt);
    console.log('- userAgent:', navigator.userAgent);
    console.log('- displayMode:', window.matchMedia('(display-mode: standalone)').matches ? 'standalone' : 'browser');
    console.log('- serviceWorker supported:', 'serviceWorker' in navigator);
    console.log('- manifest link exists:', !!document.querySelector('link[rel="manifest"]'));
    console.log('- HTTPS:', location.protocol === 'https:');
    console.log('- installInstructions:', installInstructions);
    
    // Check manifest
    fetch('/manifest.json')
      .then(response => response.json())
      .then(manifest => {
        console.log('- manifest loaded:', manifest);
      })
      .catch(error => {
        console.log('- manifest error:', error);
      });
  };

  return {
    isInstallable,
    isInstalled,
    installApp,
    debugPWAStatus,
    showInstallPrompt,
    installInstructions
  };
};
