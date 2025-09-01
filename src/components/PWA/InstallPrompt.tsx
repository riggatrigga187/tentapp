import React from 'react';
import { Download, X, Smartphone, Share, Chrome } from 'lucide-react';
import { usePWA } from '../../hooks/usePWA';

export const InstallPrompt: React.FC = () => {
  const { isInstallable, installApp, installInstructions, showInstallPrompt } = usePWA();
  const [showPrompt, setShowPrompt] = React.useState(false);
  const [dismissed, setDismissed] = React.useState(false);

  React.useEffect(() => {
    if (isInstallable && showInstallPrompt && !dismissed) {
      // Show prompt after 3 seconds
      const timer = setTimeout(() => setShowPrompt(true), 3000);
      return () => clearTimeout(timer);
    }
  }, [isInstallable, showInstallPrompt, dismissed]);

  if (!isInstallable || !showPrompt || dismissed) return null;

  // Detect browser and device
  const isAndroid = /Android/i.test(navigator.userAgent);
  const isChrome = /Chrome/i.test(navigator.userAgent) && !/Edge/i.test(navigator.userAgent);
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  const isSafari = /Safari/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent);

  const handleDismiss = () => {
    setDismissed(true);
    setShowPrompt(false);
  };

  const handleInstall = () => {
    installApp();
    setShowPrompt(false);
  };

  const getInstallIcon = () => {
    if (isIOS && isSafari) return Share;
    if (isAndroid && isChrome) return Chrome;
    return Download;
  };

  const getInstallText = () => {
    if (isIOS && isSafari) return 'Add to Home Screen';
    if (isAndroid) return 'Install App';
    return 'Install';
  };

  const InstallIcon = getInstallIcon();

  return (
    <div className="relative w-full max-w-xs"> {/* Added relative positioning and max-width */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-lg p-4 shadow-lg z-50 border border-green-500/20 animate-slide-up">
        <div className="flex items-start space-x-3">
          <div className="bg-white/10 p-2 rounded-lg flex-shrink-0">
            <Smartphone className="text-white" size={20} />
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-white font-semibold text-sm">Install Inside My Tent</h3>
            <p className="text-white/80 text-xs mt-1">
              Get the full app experience with offline access and home screen shortcut
            </p>
            
            {installInstructions && (
              <div className="mt-2 bg-black/20 rounded p-2">
                <p className="text-white/70 text-xs whitespace-pre-line">
                  {installInstructions}
                </p>
              </div>
            )}
          </div>
          
          <div className="flex space-x-2 flex-shrink-0">
            <button
              onClick={handleInstall}
              className="bg-white/20 hover:bg-white/30 text-white px-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center space-x-1"
            >
              <InstallIcon size={12} />
              <span>{getInstallText()}</span>
            </button>
            
            <button
              onClick={handleDismiss}
              className="text-white/60 hover:text-white p-1"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
