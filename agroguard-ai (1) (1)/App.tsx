import React, { useState, useRef, useEffect } from 'react';
import { Camera, Upload, RefreshCw, Sprout, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { Language, DiagnosisResponse } from './types';
import { TEXTS, MOCK_LOADING_TIPS } from './constants';
import { analyzePlantImage } from './services/geminiService';
import LanguageToggle from './components/LanguageToggle';
import DiagnosisCard from './components/DiagnosisCard';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('ar'); // Default to Arabic as per request
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<DiagnosisResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingTipIndex, setLoadingTipIndex] = useState(0);
  
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  // Cycle loading tips
  useEffect(() => {
    if (isAnalyzing) {
      const interval = setInterval(() => {
        setLoadingTipIndex((prev) => (prev + 1) % MOCK_LOADING_TIPS[lang].length);
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [isAnalyzing, lang]);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImage(base64String);
        startAnalysis(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const startAnalysis = async (base64Image: string) => {
    setIsAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      const diagnosis = await analyzePlantImage(base64Image, lang);
      setResult(diagnosis);
    } catch (err) {
      setError(TEXTS.error[lang]);
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetApp = () => {
    setImage(null);
    setResult(null);
    setError(null);
    if (cameraInputRef.current) cameraInputRef.current.value = '';
    if (galleryInputRef.current) galleryInputRef.current.value = '';
  };

  const isRtl = lang === 'ar';

  return (
    <div className={`min-h-screen bg-earth-100 font-sans pb-12 ${isRtl ? 'rtl' : 'ltr'}`} dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Navbar */}
      <header className="bg-agro-900 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-md mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-agro-500 p-2 rounded-lg">
              <Sprout size={24} className="text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-none">{TEXTS.appName[lang]}</h1>
              <p className="text-xs text-agro-100 opacity-80">{TEXTS.tagline[lang]}</p>
            </div>
          </div>
          <LanguageToggle currentLang={lang} onToggle={setLang} />
        </div>
      </header>

      <main className="max-w-md mx-auto px-4 pt-6">
        
        {/* State: Initial (No Image) */}
        {!image && (
          <div className="flex flex-col items-center justify-center min-h-[70vh] gap-6 animate-fade-in">
            <div className="text-center space-y-2 mb-4">
              <h2 className="text-2xl font-bold text-earth-900">{TEXTS.tagline[lang]}</h2>
              <p className="text-earth-800 opacity-60 max-w-[260px] mx-auto">
                 AI-powered diagnosis for Wheat, Corn, Tomato, Olive, and more.
              </p>
            </div>

            <div className="w-full space-y-4">
              {/* Camera Button */}
              <button 
                onClick={() => cameraInputRef.current?.click()}
                className="w-full bg-agro-600 hover:bg-agro-700 text-white p-6 rounded-2xl shadow-xl flex items-center justify-between group transition-all transform hover:scale-[1.02]"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-white/20 p-3 rounded-full">
                    <Camera size={32} />
                  </div>
                  <div className="text-left rtl:text-right">
                    <span className="block font-bold text-xl">{TEXTS.scanButton[lang]}</span>
                  </div>
                </div>
                <ChevronRight className={`opacity-50 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform`} />
              </button>

              {/* Gallery Button */}
              <button 
                onClick={() => galleryInputRef.current?.click()}
                className="w-full bg-white hover:bg-gray-50 text-agro-800 border-2 border-agro-100 p-5 rounded-2xl shadow-md flex items-center justify-between group transition-all transform hover:scale-[1.02]"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-agro-50 p-3 rounded-full text-agro-600">
                    <ImageIcon size={28} />
                  </div>
                  <div className="text-left rtl:text-right">
                    <span className="block font-bold text-xl">{TEXTS.galleryButton[lang]}</span>
                  </div>
                </div>
                <ChevronRight className={`opacity-50 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform`} />
              </button>

              {/* Hidden Inputs */}
              <input
                type="file"
                accept="image/*"
                capture="environment" // Forces rear camera
                ref={cameraInputRef}
                onChange={handleImageUpload}
                className="hidden"
              />
              <input
                type="file"
                accept="image/*" // Opens picker (Gallery/Files)
                ref={galleryInputRef}
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>
            
            {/* Supported Crops Icons (Visual Filler) */}
            <div className="mt-8 grid grid-cols-5 gap-4 opacity-40 grayscale">
              <img src="https://picsum.photos/seed/wheat/100/100" className="rounded-full w-12 h-12 object-cover" alt="crop" />
              <img src="https://picsum.photos/seed/corn/100/100" className="rounded-full w-12 h-12 object-cover" alt="crop" />
              <img src="https://picsum.photos/seed/tomato/100/100" className="rounded-full w-12 h-12 object-cover" alt="crop" />
              <img src="https://picsum.photos/seed/olive/100/100" className="rounded-full w-12 h-12 object-cover" alt="crop" />
              <img src="https://picsum.photos/seed/potato/100/100" className="rounded-full w-12 h-12 object-cover" alt="crop" />
            </div>
          </div>
        )}

        {/* State: Analyzing or Result */}
        {image && (
          <div className="space-y-6">
             {/* Image Preview Card */}
             <div className="relative rounded-3xl overflow-hidden shadow-lg border-4 border-white aspect-square sm:aspect-video bg-black">
                <img 
                  src={image} 
                  alt="Crop analysis" 
                  className={`w-full h-full object-cover ${isAnalyzing ? 'opacity-50 blur-sm scale-110' : ''} transition-all duration-700`} 
                />
                
                {/* Reset Button (Overlay) */}
                {!isAnalyzing && (
                  <button 
                    onClick={resetApp}
                    className="absolute top-4 right-4 rtl:right-auto rtl:left-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full backdrop-blur-md"
                  >
                    <RefreshCw size={20} />
                  </button>
                )}

                {/* Loading Overlay */}
                {isAnalyzing && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white z-10">
                    <div className="w-16 h-16 border-4 border-white/30 border-t-agro-500 rounded-full animate-spin mb-6"></div>
                    <h3 className="text-2xl font-bold mb-2">{TEXTS.analyzing[lang]}</h3>
                    <p className="text-agro-100 text-sm animate-pulse max-w-[80%]">
                      {MOCK_LOADING_TIPS[lang][loadingTipIndex]}
                    </p>
                  </div>
                )}
             </div>

             {/* Results Area */}
             {!isAnalyzing && result && (
               <DiagnosisCard data={result} lang={lang} />
             )}

             {/* Error State */}
             {!isAnalyzing && error && (
               <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center text-red-700">
                 <p className="font-bold mb-4">{error}</p>
                 <button 
                   onClick={resetApp}
                   className="bg-red-100 hover:bg-red-200 text-red-800 px-6 py-2 rounded-full font-bold transition-colors"
                 >
                   Try Again
                 </button>
               </div>
             )}

             {/* Footer Action when result is shown */}
             {!isAnalyzing && result && (
                <button 
                  onClick={resetApp}
                  className="w-full py-4 bg-earth-800 text-white rounded-xl font-bold shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2"
                >
                  <Camera size={20} />
                  {TEXTS.reset[lang]}
                </button>
             )}
          </div>
        )}
      </main>
    </div>
  );
};

export default App;