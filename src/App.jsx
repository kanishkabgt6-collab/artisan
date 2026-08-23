import React, { useState, useEffect, useRef } from 'react';
import { 
  Camera, Mic, CheckCircle2, ChevronRight, Languages, Accessibility, 
  Volume2, Sparkles, Home as HomeIcon, ShoppingBag, Users, User, 
  Settings as SettingsIcon, ArrowLeft, Plus, Globe, Smartphone, 
  Play, Sliders, DollarSign, RefreshCw, BarChart2, Shield, Eye, 
  Package, Info, Check, HelpCircle, Upload, Heart, Share2, Award, ExternalLink
} from 'lucide-react';
import { TRANSLATIONS, INITIAL_PRODUCTS, MOCK_BUYERS, ASSISTANT_RESPONSES, HELP_STEPS } from './data/mockData';

export default function App() {
  // Global States
  const [activeTab, setActiveTab] = useState('presentation'); // 'presentation' (Landing page) | 'app' (Mobile Sandbox)
  const [language, setLanguage] = useState('english'); // 'english' | 'tamil' | 'hindi'
  const [accessibilityMode, setAccessibilityMode] = useState('tap'); // 'tap' | 'voice' | 'read'
  const [textSize, setTextSize] = useState('normal'); // 'normal' | 'large' | 'xlarge'
  const [voiceGuidance, setVoiceGuidance] = useState(true);
  
  // App views
  // 'lang_select' | 'acc_select' | 'onboarding' | 'home' | 'studio' | 'voice' | 'pricing' | 'preview' | 'success' | 'products' | 'buyers' | 'profile' | 'settings' | 'help'
  const [appScreen, setAppScreen] = useState('lang_select');
  const [onboardingStep, setOnboardingStep] = useState(1);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [selectedBuyer, setSelectedBuyer] = useState(null);
  
  // Product Creation Temporary State
  const [newProduct, setNewProduct] = useState({
    image: null,
    rawImage: null,
    bgStyle: 'studio',
    name: '',
    nameTamil: '',
    nameHindi: '',
    description: '',
    descriptionTamil: '',
    descriptionHindi: '',
    category: 'Handloom',
    material: '',
    craftType: '',
    origin: '',
    price: 0,
    priceRange: '₹0 – ₹0',
    materialCost: 0,
    timeSpent: 0,
    quantity: 1,
    complexity: 'Medium',
    tags: []
  });

  // UI state variables
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [enhanceStep, setEnhanceStep] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [recordDuration, setRecordDuration] = useState(0);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [catalogLanguageTab, setCatalogLanguageTab] = useState('english'); // language tab in product preview
  const [voicePromptActive, setVoicePromptActive] = useState(false);
  const [voiceAssistantQuery, setVoiceAssistantQuery] = useState('');
  const [voiceAssistantResponse, setVoiceAssistantResponse] = useState('');
  const [proposalSentStatus, setProposalSentStatus] = useState({});
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState('');
  
  // Timer Refs
  const recordingIntervalRef = useRef(null);

  // Text to Speech Function
  const speakText = (text, langCode) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    
    // Fallback if empty
    if (!text) return;
    
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Map languages
    if (langCode === 'tamil') {
      utterance.lang = 'ta-IN';
    } else if (langCode === 'hindi') {
      utterance.lang = 'hi-IN';
    } else {
      utterance.lang = 'en-IN';
    }
    
    // Slow down speed slightly for low literacy accessibility
    utterance.rate = 0.85; 
    window.speechSynthesis.speak(utterance);
  };

  // Helper trigger voice guidance
  const triggerVoiceGuidance = (text) => {
    if (voiceGuidance || accessibilityMode === 'read') {
      speakText(text, language);
    }
  };

  // Custom notification
  const triggerNotification = (msg) => {
    setNotificationMsg(msg);
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 3500);
  };

  // Effect to speak when entering screens
  useEffect(() => {
    if (appScreen === 'lang_select') {
      triggerVoiceGuidance("Choose your language. தமிழ், हिंदी, English.");
    } else if (appScreen === 'acc_select') {
      triggerVoiceGuidance("How would you like to use Artisan AI? Tap and Read, Voice First, or Read Aloud.");
    } else if (appScreen === 'home') {
      const greeting = TRANSLATIONS[language].greeting + ". " + TRANSLATIONS[language].subheading;
      triggerVoiceGuidance(greeting);
    }
  }, [appScreen, language]);

  // Handle Speech timer
  useEffect(() => {
    if (isRecording) {
      recordingIntervalRef.current = setInterval(() => {
        setRecordDuration(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(recordingIntervalRef.current);
      setRecordDuration(0);
    }
    return () => clearInterval(recordingIntervalRef.current);
  }, [isRecording]);

  // Change App Screen Helper
  const navigateTo = (screen) => {
    setAppScreen(screen);
    window.speechSynthesis.cancel(); // Stop talking on navigate
  };

  // Switch languages and store
  const changeLanguage = (lang) => {
    setLanguage(lang);
    setCatalogLanguageTab(lang);
    triggerNotification(`Language changed to ${lang === 'tamil' ? 'தமிழ்' : lang === 'hindi' ? 'हिंदी' : 'English'}`);
  };

  // Simulate AI enhancement process
  const triggerAIEnhancement = () => {
    setIsEnhancing(true);
    setEnhanceStep(0);
    
    // 5 steps of processing
    const stepTimes = [1000, 2000, 3200, 4400, 5200];
    stepTimes.forEach((time, index) => {
      setTimeout(() => {
        setEnhanceStep(index + 1);
        if (index === stepTimes.length - 1) {
          setIsEnhancing(false);
          triggerNotification("Image enhanced successfully!");
          // Save mock enhanced image details into newProduct
          setNewProduct(prev => ({
            ...prev,
            image: "/saree_enhanced.png"
          }));
        }
      }, time);
    });
  };

  // Simulate Voice Cataloging
  const triggerVoiceCataloging = (voiceText, langOverride) => {
    setIsRecording(false);
    setIsTranscribing(true);
    
    const targetLang = langOverride || language;
    
    setTimeout(() => {
      setIsTranscribing(false);
      
      // Auto populate based on sample data
      if (targetLang === 'tamil' || voiceText.includes('கைத்தறியில்')) {
        setNewProduct(prev => ({
          ...prev,
          name: "Handwoven Cotton Saree",
          nameTamil: "கைத்தறி பருத்தி புடவை",
          nameHindi: "हस्तनिर्मित सूती साड़ी",
          description: "Lovingly crafted in Salem, Tamil Nadu, using 100% organic cotton and eco-friendly natural dyes. Lightweight and comfortable for daily wear.",
          descriptionTamil: "சேலம் பகுதியில் 100% இயற்கை பருத்தி மற்றும் சூழலுக்கு உகந்த இயற்கை சாயங்களைப் பயன்படுத்தி நேர்த்தியாக வடிவமைக்கப்பட்டது. தினசரி பயன்பாட்டிற்கு இலகுவானது மற்றும் வசதியானது.",
          descriptionHindi: "सलेम, तमिलनाडु में 100% जैविक कपास और पर्यावरण के अनुकूल प्राकृतिक रंगों का उपयोग करके तैयार की गई है। दैनिक उपयोग के लिए हल्की और आरामदायक।",
          category: "Handloom",
          material: "Organic Cotton",
          craftType: "Handloom Weaving",
          origin: "Salem, Tamil Nadu",
          price: 2450,
          priceRange: "₹2,200 – ₹2,700",
          materialCost: 1200,
          timeSpent: 14,
          quantity: 12,
          complexity: "High",
          tags: ["Saree", "Cotton", "Handloom", "Salem"]
        }));
      } else if (targetLang === 'hindi' || voiceText.includes('मिट्टी का बर्तन')) {
        setNewProduct(prev => ({
          ...prev,
          name: "Terracotta Clay Pot",
          nameTamil: "கைவினை மண் பானை",
          nameHindi: "टेराकोटा मिट्टी का घड़ा",
          description: "Traditional terracotta clay pot, hand-sculpted by multi-generational clay artisans in Khurja. Finished with hand-painted herbal motifs.",
          descriptionTamil: "குர்ஜா பகுதி கைவினைஞர்களால் பாரம்பரிய முறையில் களிமண்ணைக் கொண்டு கையால் செய்யப்பட்டது. இயற்கை மூலிகை வண்ணங்கள் தீட்டப்பட்டது.",
          descriptionHindi: "खुर्जा में पीढ़ीगत मिट्टी के कारीगरों द्वारा हस्तनिर्मित पारंपरिक टेराकोटा मिट्टी का घड़ा। हाथ से पेंट किए गए हर्बल रूपांकनों के साथ तैयार।",
          category: "Pottery",
          material: "Riverbed Clay",
          craftType: "Wheel Pottery",
          origin: "Khurja, Uttar Pradesh",
          price: 650,
          priceRange: "₹550 – ₹750",
          materialCost: 150,
          timeSpent: 4,
          quantity: 2,
          complexity: "Medium",
          tags: ["Pottery", "Clay", "Decor", "Terracotta"]
        }));
      } else {
        // Fallback or Assamese Basket
        setNewProduct(prev => ({
          ...prev,
          name: "Woven Assam Bamboo Vase",
          nameTamil: "மூங்கில் பூக்குவளை",
          nameHindi: "असम के बांस का फूलदान",
          description: "Handcrafted vase made from local wild bamboo strips in Majuli. Polished using organic tree resin for a long-lasting shine.",
          descriptionTamil: "அசாம் மஜூலி பகுதியில் உள்ளூர் மூங்கில்களைக் கொண்டு கையால் செய்யப்பட்டது. இயற்கை வார்னிஷ் பூசப்பட்ட, நீடித்த வடிவமைப்பு.",
          descriptionHindi: "माजुली में स्थानीय जंगली बांस की पट्टियों से हस्तनिर्मित फूलदान। लंबे समय तक चमक के लिए जैविक पेड़ के राल का उपयोग करके पॉलिश किया गया।",
          category: "Basketry",
          material: "Wild Bamboo",
          craftType: "Bamboo Weaving",
          origin: "Majuli, Assam",
          price: 850,
          priceRange: "₹750 – ₹950",
          materialCost: 200,
          timeSpent: 6,
          quantity: 15,
          complexity: "Medium",
          tags: ["Bamboo", "Vase", "Eco-friendly", "Assam"]
        }));
      }
      
      triggerNotification("Voice catalog generation complete!");
      navigateTo('preview');
    }, 2500);
  };

  // Perform Fair Price Suggestion
  const calculateFairPrice = () => {
    const cost = Number(newProduct.materialCost) || 500;
    const hours = Number(newProduct.timeSpent) || 8;
    const qty = Number(newProduct.quantity) || 1;
    
    // Simulated pricing logic (e.g. ₹100 per hour labor + material cost + complexity markup)
    const laborRate = 100; // Average artisan wage/hr
    const complexityMultiplier = newProduct.complexity === 'High' ? 1.4 : newProduct.complexity === 'Medium' ? 1.2 : 1.0;
    
    const laborCost = hours * laborRate;
    const totalBaseCost = cost + laborCost;
    const suggested = Math.round((totalBaseCost * complexityMultiplier) / 50) * 50; // Round to nearest 50
    
    const minRange = Math.round((suggested * 0.9) / 50) * 50;
    const maxRange = Math.round((suggested * 1.1) / 50) * 50;
    
    setNewProduct(prev => ({
      ...prev,
      price: suggested,
      priceRange: `₹${minRange.toLocaleString('en-IN')} – ₹${maxRange.toLocaleString('en-IN')}`
    }));
    
    triggerNotification("Price calculated by AI!");
    navigateTo('preview');
  };

  // Publish Product to Inventory
  const publishProductToCatalog = () => {
    const finalProduct = {
      ...newProduct,
      id: `prod-${Date.now()}`,
      status: "Active",
      createdAt: new Date().toISOString()
    };
    
    // Add raw image fallbacks
    if (!finalProduct.image) finalProduct.image = "/saree_enhanced.png";
    if (!finalProduct.rawImage) finalProduct.rawImage = "/saree_raw.png";
    
    setProducts(prev => [finalProduct, ...prev]);
    navigateTo('success');
  };

  // B2B buyer connection proposal
  const sendBuyerProposal = (buyerId, prodId) => {
    setProposalSentStatus(prev => ({
      ...prev,
      [`${buyerId}-${prodId}`]: 'sending'
    }));
    
    setTimeout(() => {
      setProposalSentStatus(prev => ({
        ...prev,
        [`${buyerId}-${prodId}`]: 'sent'
      }));
      triggerNotification("Catalog sent to distributor!");
    }, 1500);
  };

  // Floating Assistant voice question trigger
  const triggerAssistantResponse = (queryKey) => {
    setVoiceAssistantQuery(queryKey);
    const answers = ASSISTANT_RESPONSES[language] || ASSISTANT_RESPONSES['english'];
    const answerObj = answers.find(a => a.query.toLowerCase() === queryKey.toLowerCase()) || answers[0];
    
    setVoiceAssistantResponse(answerObj.text);
    speakText(answerObj.text, language);
  };

  // ==========================================
  // JUDGE GUIDED DEMO CONTROLLER (8 SCENES)
  // ==========================================
  const executeDemoScene = (sceneNum) => {
    window.speechSynthesis.cancel();
    
    switch (sceneNum) {
      case 1:
        // Set language to Tamil and open Create
        setLanguage('tamil');
        setAppScreen('studio');
        setNewProduct(prev => ({
          ...prev,
          image: null,
          rawImage: "/saree_raw.png"
        }));
        triggerNotification("Scene 1: Uploaded Salem Saree Raw Photo (Tamil)");
        break;
        
      case 2:
        // Run AI Studio enhancement steps
        setAppScreen('studio');
        setNewProduct(prev => ({
          ...prev,
          rawImage: "/saree_raw.png"
        }));
        triggerAIEnhancement();
        break;
        
      case 3:
        // Open voice cataloger and start recording Tamil speech
        setAppScreen('voice');
        setIsRecording(true);
        triggerNotification("Scene 3: Recording Tamil Audio description...");
        
        // Let it record for 3 seconds then auto-transcribe
        setTimeout(() => {
          triggerVoiceCataloging("இது கைத்தறியில் செய்யப்பட்ட பருத்தி புடவை. சேலம் பகுதியில் தயாரிக்கப்பட்டது. இயற்கையான நிறங்கள் பயன்படுத்தப்பட்டுள்ளன.", 'tamil');
        }, 3000);
        break;
        
      case 4:
        // Show structured metadata with tabs
        setAppScreen('preview');
        setCatalogLanguageTab('tamil');
        setNewProduct(prev => ({
          ...prev,
          name: "Handwoven Cotton Saree",
          nameTamil: "கைத்தறி பருத்தி புடவை",
          nameHindi: "हस्तनिर्मित सूती साड़ी",
          description: "Lovingly crafted in Salem, Tamil Nadu, using 100% organic cotton and eco-friendly natural dyes. Lightweight and comfortable for daily wear.",
          descriptionTamil: "சேலம் பகுதியில் 100% இயற்கை பருத்தி மற்றும் சூழலுக்கு உகந்த இயற்கை சாயங்களைப் பயன்படுத்தி நேர்த்தியாக வடிவமைக்கப்பட்டது. தினசரி பயன்பாட்டிற்கு இலகுவானது மற்றும் வசதியானது.",
          descriptionHindi: "सलेम,タイミング में 100% जैविक कपास और पर्यावरण के अनुकूल प्राकृतिक रंगों का उपयोग करके तैयार की गई है। दैनिक उपयोग के लिए हल्की और आरामदायक।",
          category: "Handloom",
          material: "Organic Cotton",
          craftType: "Handloom Weaving",
          origin: "Salem, Tamil Nadu",
          price: 2450,
          priceRange: "₹2,200 – ₹2,700",
          materialCost: 1200,
          timeSpent: 14,
          quantity: 12,
          complexity: "High",
          tags: ["Saree", "Cotton", "Handloom", "Salem"],
          image: "/saree_enhanced.png",
          rawImage: "/saree_raw.png"
        }));
        triggerNotification("Scene 4: Catalog parsed automatically.");
        break;
        
      case 5:
        // Open pricing tool
        setAppScreen('pricing');
        setNewProduct(prev => ({
          ...prev,
          materialCost: 1200,
          timeSpent: 14,
          complexity: "High"
        }));
        triggerNotification("Scene 5: AI Fair Price Assistant Opened");
        break;
        
      case 6:
        // Set price, review, and tap Publish
        setAppScreen('preview');
        setNewProduct(prev => ({
          ...prev,
          price: 2450,
          priceRange: "₹2,200 – ₹2,700"
        }));
        setTimeout(() => {
          publishProductToCatalog();
        }, 1500);
        break;
        
      case 7:
        // Go to Buyers page and view best matching
        setAppScreen('buyers');
        // Match Salem Saree (which is prod-1 or our recently created product)
        setSelectedBuyer(MOCK_BUYERS[0]); // Chennai Handicraft Store
        triggerNotification("Scene 7: Found B2B Buyers with 94% compatibility!");
        break;
        
      case 8:
        // Summary complete onboarding screen
        setAppScreen('success');
        triggerNotification("Scene 8: Completed onboarding journey.");
        break;
        
      default:
        break;
    }
  };

  // Helpers to format text classes based on user preferences
  const getTextSizeClass = () => {
    if (textSize === 'large') return 'text-lg';
    if (textSize === 'xlarge') return 'text-xl';
    return 'text-base';
  };

  const getHeadingSizeClass = (level) => {
    if (textSize === 'large') {
      return level === 1 ? 'text-3xl' : 'text-2xl';
    }
    if (textSize === 'xlarge') {
      return level === 1 ? 'text-4xl' : 'text-3xl';
    }
    return level === 1 ? 'text-2xl font-bold' : 'text-xl font-semibold';
  };

  return (
    <div className="min-h-screen bg-heritage-ivory flex flex-col relative overflow-x-hidden">
      
      {/* Dynamic Toast Notification */}
      {showNotification && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-heritage-dark text-heritage-ivory px-6 py-3 rounded-full shadow-2xl border border-heritage-saffron flex items-center space-x-2 text-sm font-medium animate-bounce">
          <Sparkles className="h-4 w-4 text-heritage-saffron" />
          <span>{notificationMsg}</span>
        </div>
      )}

      {/* Presentation Header Bar (Toggle View) */}
      <header className="bg-heritage-dark text-heritage-ivory px-6 py-4 flex flex-col md:flex-row justify-between items-center border-b border-heritage-beige z-40">
        <div className="flex items-center space-x-3 mb-4 md:mb-0">
          <div className="bg-gradient-to-tr from-heritage-terracotta to-heritage-saffron p-2.5 rounded-xl shadow-lg flex items-center justify-center">
            <Sparkles className="h-6 w-6 text-heritage-ivory" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-wide flex items-center">
              Artisan<span className="text-heritage-saffron">AI</span>
              <span className="ml-2.5 text-xs bg-heritage-green/90 text-heritage-ivory px-2 py-0.5 rounded-full border border-heritage-beige/25">Hackathon Prototype</span>
            </h1>
            <p className="text-xs text-heritage-beige/70 italic">Problem Statement 26090: Digital Marketplace Accessibility Layer</p>
          </div>
        </div>
        
        {/* Toggle between landing page and mobile sandbox */}
        <div className="bg-heritage-beige/10 p-1.5 rounded-xl border border-heritage-beige/15 flex space-x-2">
          <button 
            onClick={() => { setActiveTab('presentation'); window.speechSynthesis.cancel(); }}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-bold transition ${activeTab === 'presentation' ? 'bg-heritage-terracotta text-heritage-ivory shadow' : 'text-heritage-beige hover:text-heritage-ivory'}`}
          >
            <Globe className="h-4 w-4" />
            <span>1. Presentation Landing Page</span>
          </button>
          <button 
            onClick={() => { setActiveTab('app'); navigateTo('lang_select'); }}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-bold transition ${activeTab === 'app' ? 'bg-heritage-terracotta text-heritage-ivory shadow' : 'text-heritage-beige hover:text-heritage-ivory'}`}
          >
            <Smartphone className="h-4 w-4" />
            <span>2. Mobile App Sandbox</span>
          </button>
        </div>
      </header>

      {/* =========================================================================
          VIEW A: LANDING PRESENTATION PAGE FOR JUDGES
          ========================================================================= */}
      {activeTab === 'presentation' && (
        <div className="flex-1 flex flex-col heritage-pattern relative pb-16">
          <div className="absolute inset-0 bg-heritage-ivory/95 z-0"></div>
          
          <div className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Hero Text */}
            <div className="space-y-6">
              <span className="bg-heritage-terracotta/10 text-heritage-terracotta text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-heritage-terracotta/20">
                🇮🇳 Empowering Rural Craftsmanship
              </span>
              <h2 className="text-4xl md:text-5xl font-extrabold text-heritage-dark leading-tight">
                Empowering Artisans to Sell Beyond Their Village.
              </h2>
              <p className="text-lg text-heritage-dark/70 leading-relaxed">
                ArtisanAI is an intelligence-driven accessibility bridge that converts a simple photo and native speech description into a premium, multilingual online marketplace listing. Designed for rural craftsmen with low digital literacy.
              </p>
              
              {/* Feature Tags */}
              <div className="grid grid-cols-2 gap-3.5 pt-4">
                <div className="flex items-center space-x-2.5 bg-white p-3 rounded-xl border border-heritage-beige shadow-sm">
                  <CheckCircle2 className="h-5 w-5 text-heritage-green" />
                  <span className="text-sm font-semibold text-heritage-dark">Voice-First Experience</span>
                </div>
                <div className="flex items-center space-x-2.5 bg-white p-3 rounded-xl border border-heritage-beige shadow-sm">
                  <CheckCircle2 className="h-5 w-5 text-heritage-green" />
                  <span className="text-sm font-semibold text-heritage-dark">AI Product Studio</span>
                </div>
                <div className="flex items-center space-x-2.5 bg-white p-3 rounded-xl border border-heritage-beige shadow-sm">
                  <CheckCircle2 className="h-5 w-5 text-heritage-green" />
                  <span className="text-sm font-semibold text-heritage-dark">AI Fair Pricing Guider</span>
                </div>
                <div className="flex items-center space-x-2.5 bg-white p-3 rounded-xl border border-heritage-beige shadow-sm">
                  <CheckCircle2 className="h-5 w-5 text-heritage-green" />
                  <span className="text-sm font-semibold text-heritage-dark">B2B Wholesaler Match</span>
                </div>
              </div>

              {/* Call to Actions */}
              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 pt-6">
                <button 
                  onClick={() => { setActiveTab('app'); navigateTo('lang_select'); }}
                  className="bg-heritage-terracotta hover:bg-heritage-terracotta/90 text-heritage-ivory font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
                >
                  <span>Launch Mobile Sandbox</span>
                  <ChevronRight className="h-5 w-5" />
                </button>
                <button 
                  onClick={() => { setActiveTab('app'); navigateTo('lang_select'); setTimeout(() => executeDemoScene(1), 100); }}
                  className="bg-heritage-green hover:bg-heritage-green/90 text-heritage-ivory font-bold px-6 py-4 rounded-xl shadow-md transition flex items-center justify-center space-x-2"
                >
                  <Play className="h-4 w-4" />
                  <span>Start Guided Judge Demo</span>
                </button>
              </div>
            </div>

            {/* Right Visual Collage */}
            <div className="bg-heritage-beige/50 p-6 md:p-8 rounded-3xl border border-heritage-beige/80 shadow-premium relative max-w-lg mx-auto lg:max-w-none">
              <div className="absolute top-3 left-3 text-xs font-bold text-heritage-terracotta flex items-center space-x-1">
                <Sparkles className="h-3 w-3" />
                <span>Core Onboarding Journey</span>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4">
                
                {/* Block 1: Raw Image */}
                <div className="bg-white p-3.5 rounded-2xl border border-heritage-beige shadow-sm flex flex-col justify-between">
                  <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded font-bold self-start mb-2">1. Raw Photo</span>
                  <img src="/saree_raw.png" alt="Raw product" className="h-28 w-full object-cover rounded-lg border mb-2 bg-heritage-ivory" />
                  <span className="text-[11px] text-heritage-dark/60 font-semibold truncate">Folded saree on cot</span>
                </div>

                {/* Block 2: AI Enhancer */}
                <div className="bg-white p-3.5 rounded-2xl border border-heritage-beige shadow-sm flex flex-col justify-between">
                  <span className="text-xs bg-heritage-green/10 text-heritage-green px-2 py-0.5 rounded font-bold self-start mb-2">2. AI Cleaned</span>
                  <img src="/saree_enhanced.png" alt="Enhanced product" className="h-28 w-full object-cover rounded-lg border mb-2 bg-heritage-ivory" />
                  <span className="text-[11px] text-heritage-dark/60 font-semibold truncate">Studio mannequin studio lighting</span>
                </div>

                {/* Block 3: Voice */}
                <div className="bg-white p-3.5 rounded-2xl border border-heritage-beige shadow-sm flex flex-col justify-between">
                  <span className="text-xs bg-heritage-saffron/10 text-heritage-saffron px-2 py-0.5 rounded font-bold self-start mb-2">3. Speech-to-Catalog</span>
                  <div className="h-28 flex flex-col items-center justify-center bg-heritage-ivory rounded-lg border p-2 text-center">
                    <Mic className="h-8 w-8 text-heritage-terracotta mb-1" />
                    <span className="text-[10px] font-semibold text-heritage-dark">"இது சேலம் பருத்தி புடவை..."</span>
                  </div>
                  <span className="text-[11px] text-heritage-dark/60 font-semibold">Voice transcription parsed</span>
                </div>

                {/* Block 4: Fair Price */}
                <div className="bg-white p-3.5 rounded-2xl border border-heritage-beige shadow-sm flex flex-col justify-between">
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-bold self-start mb-2">4. AI Fair Pricing</span>
                  <div className="h-28 flex flex-col items-center justify-center bg-heritage-ivory rounded-lg border p-2 text-center">
                    <span className="text-2xl font-black text-heritage-green">₹2,450</span>
                    <span className="text-[9px] text-heritage-dark/50">Suggested Margin: ₹950</span>
                  </div>
                  <span className="text-[11px] text-heritage-dark/60 font-semibold">Ensuring living wages</span>
                </div>

              </div>
            </div>

          </div>

          {/* Impact Stats */}
          <div className="max-w-6xl mx-auto px-6 w-full relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
            <div className="bg-white p-6 rounded-2xl border border-heritage-beige/80 shadow-sm text-center">
              <span className="block text-3xl font-extrabold text-heritage-terracotta">Tamil & Hindi</span>
              <span className="text-sm font-semibold text-heritage-dark/60">Fully Supported (Prototype)</span>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-heritage-beige/80 shadow-sm text-center">
              <span className="block text-3xl font-extrabold text-heritage-green">100% Voice</span>
              <span className="text-sm font-semibold text-heritage-dark/60">No typing onboarding capability</span>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-heritage-beige/80 shadow-sm text-center">
              <span className="block text-3xl font-extrabold text-heritage-saffron">90%+ Match</span>
              <span className="text-sm font-semibold text-heritage-dark/60">AI B2B distributor matching</span>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-heritage-beige/80 shadow-sm text-center">
              <span className="block text-3xl font-extrabold text-heritage-dark">Offline-Ready</span>
              <span className="text-sm font-semibold text-heritage-dark/60">Local draft caching prototype</span>
            </div>
          </div>

          {/* Section: Why ArtisanAI */}
          <div className="max-w-6xl mx-auto px-6 w-full relative z-10 mt-20">
            <h3 className="text-2xl font-extrabold text-heritage-dark text-center mb-10">Why ArtisanAI? Transforming Hurdles into Digital Assets</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              <div className="bg-white p-8 rounded-2xl border border-heritage-beige shadow-sm space-y-3">
                <div className="bg-heritage-terracotta/10 text-heritage-terracotta p-3 rounded-xl w-fit">
                  <Camera className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-bold text-heritage-dark">📸 Premium Product Photography</h4>
                <p className="text-sm text-heritage-dark/70 leading-relaxed">
                  Artisans often photograph products against household backgrounds. AI Studio cleans the background clutter, applies professional lighting, and places crafts in premium settings.
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl border border-heritage-beige shadow-sm space-y-3">
                <div className="bg-heritage-green/10 text-heritage-green p-3 rounded-xl w-fit">
                  <Mic className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-bold text-heritage-dark">🎙️ Speech-to-Catalog Interface</h4>
                <p className="text-sm text-heritage-dark/70 leading-relaxed">
                  Eliminates typing. Artisans speak in their native tongue. Whisper transcripts convert descriptions and identify sizes, material, and category tags automatically.
                </p>
              </div>

              <div className="bg-white p-8 rounded-2xl border border-heritage-beige shadow-sm space-y-3">
                <div className="bg-heritage-saffron/10 text-heritage-saffron p-3 rounded-xl w-fit">
                  <DollarSign className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-bold text-heritage-dark">💰 Live Fair Wages Protection</h4>
                <p className="text-sm text-heritage-dark/70 leading-relaxed">
                  Artisans often underprice work. The AI Fair Price assistant evaluates material costs and time spent against market benchmarks, calculating suggested retail and wholesale ranges.
                </p>
              </div>

            </div>
          </div>

          {/* Section: Technical & Future Architecture */}
          <div className="max-w-6xl mx-auto px-6 w-full relative z-10 mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-heritage-dark text-heritage-ivory p-8 rounded-3xl space-y-6">
              <h4 className="text-xl font-bold border-b border-heritage-beige/25 pb-3">Technical Stack (Design Architecture)</h4>
              <ul className="space-y-4 text-sm text-heritage-beige/80">
                <li className="flex justify-between border-b border-heritage-beige/10 pb-2">
                  <span className="font-bold">Frontend Framework:</span>
                  <span>React + Vite (JavaScript)</span>
                </li>
                <li className="flex justify-between border-b border-heritage-beige/10 pb-2">
                  <span className="font-bold">Styling Engine:</span>
                  <span>Tailwind CSS (Heritage Colors)</span>
                </li>
                <li className="flex justify-between border-b border-heritage-beige/10 pb-2">
                  <span className="font-bold">Animations:</span>
                  <span>Framer Motion & Native Keyframes</span>
                </li>
                <li className="flex justify-between border-b border-heritage-beige/10 pb-2">
                  <span className="font-bold">Suggested Backend:</span>
                  <span>FastAPI + Python (Image & Speech Processing)</span>
                </li>
                <li className="flex justify-between border-b border-heritage-beige/10 pb-2">
                  <span className="font-bold">Speech Services:</span>
                  <span>Whisper API (Speech-to-Text)</span>
                </li>
                <li className="flex justify-between pb-2">
                  <span className="font-bold">Local Storage:</span>
                  <span>Saves selected languages & draft listings</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-heritage-beige shadow-sm space-y-6">
              <h4 className="text-xl font-bold text-heritage-dark border-b pb-3">Future Product Roadmap</h4>
              <div className="space-y-4 text-xs">
                <div>
                  <span className="font-bold text-heritage-terracotta text-sm block">Phase 1 — Interactive Hackathon Showcase</span>
                  <p className="text-heritage-dark/70">Complete UI Flow, simulated AI image studio with before/after slider, Tamil voice transcribe cataloging, and price gauge.</p>
                </div>
                <div>
                  <span className="font-bold text-heritage-green text-sm block">Phase 2 — Multi-Language Support Expansion</span>
                  <p className="text-heritage-dark/70">Integration of Kannada, Telugu, Bengali, and Marathi dialects with voice guidance narration.</p>
                </div>
                <div>
                  <span className="font-bold text-heritage-saffron text-sm block">Phase 3 — Government ONDU/ONDC Integration</span>
                  <p className="text-heritage-dark/70">One-tap upload directly to ONDC public seller network, matching state handicrafts boards' catalog systems.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}


      {/* =========================================================================
          VIEW B: INTERACTIVE MOBILE SANDBOX & JUDGE ASSISTED PANEL
          ========================================================================= */}
      {activeTab === 'app' && (
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 lg:p-12 items-start relative z-10 max-w-7xl mx-auto w-full">
          
          {/* COLUMN 1: JUDGE GUIDE & FLOW DRIVE PANEL (Desktop only, 5 columns) */}
          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-heritage-beige shadow-premium space-y-6">
            <div>
              <h2 className="text-xl font-extrabold text-heritage-dark flex items-center space-x-2">
                <Award className="h-5 w-5 text-heritage-terracotta" />
                <span>Judge's Demo Dashboard</span>
              </h2>
              <p className="text-xs text-heritage-dark/60 mt-1">
                Click a scene to instantly drive the mobile simulator on the right through the core product creation and matching workflow.
              </p>
            </div>

            {/* Guided Timeline */}
            <div className="space-y-3">
              {[
                { step: 1, title: "Scene 1: Upload Raw Product (Tamil)", desc: "Simulates uploading an ordinary photo of Salem Handwoven Saree with background noise." },
                { step: 2, title: "Scene 2: Run AI Photo Enhancement", desc: "Simulates AI background removal, studio relighting, and loads the Before/After slider." },
                { step: 3, title: "Scene 3: Speak Description in Tamil", desc: "Artisan Laxmi speaks Tamil: 'இது கைத்தறியில் செய்யப்பட்ட...'. Waveform visualizes recording." },
                { step: 4, title: "Scene 4: Catalog Parsing & Translation", desc: "AI extracts material, origin, description and generates English/Hindi/Tamil tabs." },
                { step: 5, title: "Scene 5: AI Fair Price recommendation", desc: "Shows suggested wholesale value based on 14 hours of work, with native language audio." },
                { step: 6, title: "Scene 6: Publish Listing", desc: "Shows final professional marketplace item card, then click to catalog." },
                { step: 7, title: "Scene 7: Discover B2B Wholesalers", desc: "Identifies Chennai Handicraft Store with 94% match. Send product directly." },
                { step: 8, title: "Scene 8: Success Journey", desc: "Onboarding success page highlighting the ultimate physical-to-digital pathway." }
              ].map((s) => (
                <button
                  key={s.step}
                  onClick={() => executeDemoScene(s.step)}
                  className="w-full text-left p-3 rounded-xl border border-heritage-beige hover:border-heritage-terracotta hover:bg-heritage-ivory transition flex items-start space-x-3 text-xs"
                >
                  <div className="bg-heritage-terracotta text-heritage-ivory h-5 w-5 rounded-full flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                    {s.step}
                  </div>
                  <div>
                    <strong className="block font-bold text-heritage-dark">{s.title}</strong>
                    <span className="text-heritage-dark/60 text-[10px]">{s.desc}</span>
                  </div>
                </button>
              ))}
            </div>

            {/* Simulated Live Features */}
            <div className="bg-heritage-ivory p-4 rounded-2xl border border-heritage-beige/80">
              <span className="text-xs font-bold text-heritage-terracotta block mb-2">🔊 TTS Voice Synthesizer Info</span>
              <p className="text-[10px] text-heritage-dark/70 leading-relaxed">
                Our prototype uses the browser's <strong>SpeechSynthesis API</strong>. When you click the <strong>"Listen"</strong> button in the simulator, it will narrate descriptions using native Indian accents (Tamil, Hindi, and English). Make sure your volume is on!
              </p>
            </div>
          </div>

          {/* COLUMN 2: MOBILE EMULATOR FRAMEWORK (7 columns) */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center">
            
            {/* Phone Body Wrapper */}
            <div className="w-[375px] h-[780px] bg-heritage-dark rounded-[50px] p-3 shadow-2xl border-[6px] border-heritage-brown/50 relative flex flex-col overflow-hidden">
              
              {/* Phone Camera Notch */}
              <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-32 h-5 bg-heritage-dark rounded-full z-50 flex items-center justify-around px-4">
                <div className="w-2.5 h-2.5 bg-zinc-800 rounded-full"></div>
                <div className="w-12 h-1 bg-zinc-800 rounded-full"></div>
                <div className="w-2 h-2 bg-blue-900 rounded-full"></div>
              </div>

              {/* Screen Content Container */}
              <div className="flex-1 bg-heritage-ivory rounded-[38px] overflow-hidden flex flex-col relative pt-6 text-heritage-dark">
                
                {/* Phone Status Bar */}
                <div className="bg-heritage-ivory/85 absolute top-0 inset-x-0 h-7 px-6 py-1 flex justify-between items-center text-[10px] font-bold text-heritage-dark/85 z-40">
                  <span>9:41 AM</span>
                  <div className="flex items-center space-x-1.5">
                    <span className="bg-heritage-green/20 text-heritage-green px-1.5 py-0.2 rounded font-black text-[8px]">PROTOTYPE</span>
                    <span>5G</span>
                    <div className="w-5 h-2.5 border border-heritage-dark rounded-sm p-0.5 flex">
                      <div className="flex-1 bg-heritage-green rounded-2xs"></div>
                    </div>
                  </div>
                </div>

                {/* Mobile Top Header (AppName, language switcher, accessibility mode) */}
                {appScreen !== 'lang_select' && appScreen !== 'acc_select' && appScreen !== 'onboarding' && (
                  <div className="bg-white border-b border-heritage-beige px-4 py-3 flex justify-between items-center mt-1 z-30 shrink-0">
                    <div className="flex items-center space-x-2">
                      <div className="bg-heritage-terracotta p-1.5 rounded-lg">
                        <Sparkles className="h-4 w-4 text-heritage-ivory" />
                      </div>
                      <span className="font-extrabold text-sm tracking-wide text-heritage-dark">ArtisanAI</span>
                    </div>

                    <div className="flex items-center space-x-1">
                      {/* Language Quick-Switch Trigger */}
                      <button 
                        onClick={() => {
                          const nextLang = language === 'english' ? 'tamil' : language === 'tamil' ? 'hindi' : 'english';
                          changeLanguage(nextLang);
                        }}
                        className="p-1.5 hover:bg-heritage-beige rounded-full text-heritage-terracotta border border-heritage-beige flex items-center space-x-1"
                        title="Quick language change"
                      >
                        <Languages className="h-4 w-4" />
                        <span className="text-[10px] font-bold uppercase">{language.substring(0, 2)}</span>
                      </button>

                      {/* Accessibility Settings Quick Link */}
                      <button 
                        onClick={() => navigateTo('settings')}
                        className="p-1.5 hover:bg-heritage-beige rounded-full text-heritage-green border border-heritage-beige"
                        title="Accessibility settings"
                      >
                        <Accessibility className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* =========================================================================
                    SCREEN 1: LANGUAGE SELECTION ONBOARDING
                    ========================================================================= */}
                {appScreen === 'lang_select' && (
                  <div className="flex-1 flex flex-col justify-between p-6 pt-10">
                    <div className="text-center space-y-4">
                      <div className="mx-auto bg-gradient-to-tr from-heritage-terracotta to-heritage-saffron p-5 rounded-2xl w-fit shadow-md">
                        <Sparkles className="h-10 w-10 text-heritage-ivory" />
                      </div>
                      <h2 className="text-xl font-extrabold text-heritage-dark">ArtisanAI</h2>
                      <p className="text-xs text-heritage-dark/60 font-semibold">Your Craft. Your Voice. Your Market.</p>
                    </div>

                    <div className="space-y-3 my-6">
                      <h3 className="text-sm font-bold text-center text-heritage-dark mb-4">Choose your language / மொழி</h3>
                      
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { id: 'tamil', flag: '🇮🇳', label: 'தமிழ் (Tamil)', active: true },
                          { id: 'hindi', flag: '🇮🇳', label: 'हिंदी (Hindi)', active: true },
                          { id: 'english', flag: '🇬🇧', label: 'English', active: true },
                          { id: 'telugu', flag: '🇮🇳', label: 'తెలుగు (Telugu)', active: false },
                          { id: 'kannada', flag: '🇮🇳', label: 'ಕನ್ನಡ (Kannada)', active: false },
                          { id: 'malayalam', flag: '🇮🇳', label: 'മലയാളം (Malayalam)', active: false },
                          { id: 'bengali', flag: '🇮🇳', label: 'বাংলা (Bengali)', active: false },
                          { id: 'marathi', flag: '🇮🇳', label: 'मराठी (Marathi)', active: false }
                        ].map((lang) => (
                          <button
                            key={lang.id}
                            disabled={!lang.active}
                            onClick={() => {
                              if (lang.active) {
                                changeLanguage(lang.id);
                                navigateTo('acc_select');
                              }
                            }}
                            className={`p-3 rounded-xl border text-left flex flex-col justify-between h-18 transition ${
                              !lang.active ? 'opacity-40 border-dashed border-heritage-beige bg-heritage-ivory cursor-not-allowed' :
                              language === lang.id ? 'border-heritage-terracotta bg-heritage-terracotta/5 shadow-sm' : 'border-heritage-beige bg-white hover:border-heritage-terracotta'
                            }`}
                          >
                            <span className="text-lg">{lang.flag}</span>
                            <span className="text-xs font-bold text-heritage-dark">{lang.label}</span>
                            {!lang.active && <span className="text-[8px] text-heritage-terracotta font-semibold">Soon</span>}
                          </button>
                        ))}
                      </div>
                    </div>

                    <p className="text-[10px] text-center text-heritage-dark/50 font-semibold">More Indian languages added in Phase 2</p>
                  </div>
                )}

                {/* =========================================================================
                    SCREEN 2: ACCESSIBILITY MODE SELECTION
                    ========================================================================= */}
                {appScreen === 'acc_select' && (
                  <div className="flex-1 flex flex-col justify-between p-6 pt-10">
                    <div className="space-y-2">
                      <button 
                        onClick={() => navigateTo('lang_select')}
                        className="text-xs text-heritage-terracotta font-bold flex items-center space-x-1"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>{TRANSLATIONS[language].back}</span>
                      </button>
                      <h3 className="text-base font-extrabold text-heritage-dark pt-2">
                        {TRANSLATIONS[language].choose_mode}
                      </h3>
                    </div>

                    <div className="space-y-4 my-6">
                      {[
                        { id: 'tap', title: TRANSLATIONS[language].mode_tap, desc: TRANSLATIONS[language].mode_tap_desc },
                        { id: 'voice', title: TRANSLATIONS[language].mode_voice, desc: TRANSLATIONS[language].mode_voice_desc },
                        { id: 'read', title: TRANSLATIONS[language].mode_read, desc: TRANSLATIONS[language].mode_read_desc }
                      ].map((mode) => (
                        <button
                          key={mode.id}
                          onClick={() => {
                            setAccessibilityMode(mode.id);
                            if (mode.id === 'read') {
                              speakText("Read aloud mode activated", language);
                            }
                            navigateTo('onboarding');
                          }}
                          className={`w-full p-4 rounded-2xl border text-left flex items-start space-x-3 transition ${
                            accessibilityMode === mode.id ? 'border-heritage-green bg-heritage-green/5 shadow-sm' : 'border-heritage-beige bg-white hover:border-heritage-green'
                          }`}
                        >
                          <div className="mt-1">
                            {accessibilityMode === mode.id ? (
                              <div className="h-5 w-5 bg-heritage-green rounded-full flex items-center justify-center">
                                <Check className="h-3 w-3 text-heritage-ivory" />
                              </div>
                            ) : (
                              <div className="h-5 w-5 border border-heritage-beige rounded-full"></div>
                            )}
                          </div>
                          <div>
                            <span className="font-extrabold text-sm block text-heritage-dark">{mode.title}</span>
                            <span className="text-[11px] text-heritage-dark/60 font-medium block mt-0.5">{mode.desc}</span>
                          </div>
                        </button>
                      ))}
                    </div>

                    <button 
                      onClick={() => navigateTo('onboarding')}
                      className="bg-heritage-terracotta hover:bg-heritage-terracotta/90 text-heritage-ivory font-bold py-3.5 rounded-xl w-full text-xs shadow-md"
                    >
                      {TRANSLATIONS[language].start_journey}
                    </button>
                  </div>
                )}

                {/* =========================================================================
                    SCREEN 3: 3-STEP ONBOARDING INSTRUCTION
                    ========================================================================= */}
                {appScreen === 'onboarding' && (
                  <div className="flex-1 flex flex-col justify-between p-6">
                    <div className="flex justify-between items-center">
                      <button 
                        onClick={() => navigateTo('acc_select')}
                        className="text-xs text-heritage-terracotta font-bold flex items-center space-x-1"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>{TRANSLATIONS[language].back}</span>
                      </button>
                      <span className="text-xs font-bold text-heritage-dark/50">Step {onboardingStep} of 3</span>
                    </div>

                    {/* Step illustration and text */}
                    <div className="my-auto space-y-6 text-center">
                      {onboardingStep === 1 && (
                        <div className="space-y-6">
                          {/* Simulated Illustration */}
                          <div className="bg-heritage-beige/50 border border-heritage-beige h-40 w-full rounded-2xl flex flex-col items-center justify-center p-4 shadow-inner relative overflow-hidden">
                            <img src="/artisan_lakshmi.png" alt="Lakshmi portrait" className="absolute inset-0 h-full w-full object-cover opacity-60" />
                            <div className="absolute inset-0 bg-gradient-to-t from-heritage-dark/80 via-transparent to-transparent"></div>
                            <span className="relative z-10 text-2xl">👩‍🌾</span>
                            <span className="relative z-10 text-xs font-bold text-heritage-ivory mt-1">Salem Handloom Weaver</span>
                          </div>
                          <div className="space-y-2">
                            <h3 className="text-base font-extrabold text-heritage-dark leading-snug">
                              {TRANSLATIONS[language].step1_title}
                            </h3>
                            <p className="text-xs text-heritage-dark/70 font-semibold leading-relaxed">
                              {TRANSLATIONS[language].step1_sub}
                            </p>
                          </div>
                        </div>
                      )}

                      {onboardingStep === 2 && (
                        <div className="space-y-6">
                          <div className="bg-heritage-beige/50 border border-heritage-beige h-40 w-full rounded-2xl flex items-center justify-around p-4 shadow-inner">
                            <div className="text-center">
                              <span className="block text-xl">📸</span>
                              <span className="text-[10px] text-red-500 font-bold bg-red-50 px-1 rounded">Raw Image</span>
                            </div>
                            <ChevronRight className="h-5 w-5 text-heritage-terracotta" />
                            <div className="text-center">
                              <span className="block text-xl">✨</span>
                              <span className="text-[10px] text-heritage-green font-bold bg-green-50 px-1 rounded">AI Enhanced</span>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <h3 className="text-base font-extrabold text-heritage-dark leading-snug">
                              {TRANSLATIONS[language].step2_title}
                            </h3>
                            <p className="text-xs text-heritage-dark/70 font-semibold leading-relaxed">
                              {TRANSLATIONS[language].step2_sub}
                            </p>
                          </div>
                        </div>
                      )}

                      {onboardingStep === 3 && (
                        <div className="space-y-6">
                          <div className="bg-heritage-beige/50 border border-heritage-beige h-40 w-full rounded-2xl flex flex-col items-center justify-center p-4 shadow-inner">
                            <Mic className="h-10 w-10 text-heritage-terracotta mb-2 animate-pulse" />
                            <div className="flex space-x-1.5 items-center bg-white border px-3 py-1.5 rounded-full">
                              <span className="text-[9px] font-bold text-heritage-dark italic">"இது கைத்தறியில் செய்த..."</span>
                              <ChevronRight className="h-3 w-3" />
                              <span className="text-[9px] font-bold text-heritage-green">Handwoven Cotton Saree</span>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <h3 className="text-base font-extrabold text-heritage-dark leading-snug">
                              {TRANSLATIONS[language].step3_title}
                            </h3>
                            <p className="text-xs text-heritage-dark/70 font-semibold leading-relaxed">
                              {TRANSLATIONS[language].step3_sub}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-3">
                      {/* Slide dots */}
                      <div className="flex justify-center space-x-1.5">
                        {[1, 2, 3].map(step => (
                          <div 
                            key={step} 
                            className={`h-2 rounded-full transition-all ${onboardingStep === step ? 'w-5 bg-heritage-terracotta' : 'w-2 bg-heritage-beige'}`}
                          />
                        ))}
                      </div>

                      {/* Next / Go Button */}
                      {onboardingStep < 3 ? (
                        <button 
                          onClick={() => setOnboardingStep(prev => prev + 1)}
                          className="bg-heritage-terracotta hover:bg-heritage-terracotta/90 text-heritage-ivory font-bold py-3.5 rounded-xl w-full text-xs shadow-md flex items-center justify-center space-x-1"
                        >
                          <span>Continue</span>
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      ) : (
                        <button 
                          onClick={() => navigateTo('home')}
                          className="bg-heritage-green hover:bg-heritage-green/90 text-heritage-ivory font-bold py-3.5 rounded-xl w-full text-xs shadow-md"
                        >
                          {TRANSLATIONS[language].start_journey}
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* =========================================================================
                    SCREEN 4: HOME SCREEN (ARTISAN DASHBOARD)
                    ========================================================================= */}
                {appScreen === 'home' && (
                  <div className="flex-1 flex flex-col justify-between overflow-y-auto p-4 space-y-4">
                    
                    {/* Welcome greeting */}
                    <div className="bg-gradient-to-r from-heritage-beige/35 to-heritage-ivory p-4 rounded-2xl border border-heritage-beige/80">
                      <div className="flex items-center space-x-3">
                        <img 
                          src="/artisan_lakshmi.png" 
                          alt="Lakshmi profile" 
                          className="h-10 w-10 object-cover rounded-full border border-heritage-saffron" 
                        />
                        <div>
                          <h3 className="font-extrabold text-sm text-heritage-dark truncate">
                            {TRANSLATIONS[language].greeting}
                          </h3>
                          <span className="text-[10px] text-heritage-dark/60 font-semibold block">Salem Traditional Weaver</span>
                        </div>
                      </div>
                    </div>

                    {/* Quick Help Card */}
                    <div 
                      onClick={() => navigateTo('help')}
                      className="bg-heritage-saffron/10 border border-heritage-saffron/30 p-3 rounded-xl flex items-center justify-between cursor-pointer hover:bg-heritage-saffron/15 transition"
                    >
                      <div className="flex items-center space-x-2">
                        <HelpCircle className="h-4 w-4 text-heritage-saffron" />
                        <span className="text-xs font-bold text-heritage-dark">How to list your first craft? (Tamil/Hindi guide)</span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-heritage-saffron" />
                    </div>

                    {/* Action Cards (Grid layout) */}
                    <div className="space-y-3">
                      
                      {/* Card 1: Create Product */}
                      <button
                        onClick={() => navigateTo('studio')}
                        className="w-full text-left bg-white p-3.5 rounded-xl border border-heritage-beige shadow-sm hover:border-heritage-terracotta hover:bg-heritage-ivory transition flex items-center space-x-4"
                      >
                        <div className="bg-heritage-terracotta/10 text-heritage-terracotta p-2.5 rounded-xl">
                          <Camera className="h-6 w-6" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-extrabold text-xs text-heritage-dark">
                            {TRANSLATIONS[language].card1_title}
                          </h4>
                          <p className="text-[10px] text-heritage-dark/60 font-semibold mt-0.5">
                            {TRANSLATIONS[language].card1_desc}
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-heritage-dark/30" />
                      </button>

                      {/* Card 2: Voice Cataloger */}
                      <button
                        onClick={() => navigateTo('voice')}
                        className="w-full text-left bg-white p-3.5 rounded-xl border border-heritage-beige shadow-sm hover:border-heritage-terracotta hover:bg-heritage-ivory transition flex items-center space-x-4"
                      >
                        <div className="bg-heritage-green/10 text-heritage-green p-2.5 rounded-xl">
                          <Mic className="h-6 w-6" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-extrabold text-xs text-heritage-dark">
                            {TRANSLATIONS[language].card2_title}
                          </h4>
                          <p className="text-[10px] text-heritage-dark/60 font-semibold mt-0.5">
                            {TRANSLATIONS[language].card2_desc}
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-heritage-dark/30" />
                      </button>

                      {/* Card 3: Fair Price */}
                      <button
                        onClick={() => navigateTo('pricing')}
                        className="w-full text-left bg-white p-3.5 rounded-xl border border-heritage-beige shadow-sm hover:border-heritage-terracotta hover:bg-heritage-ivory transition flex items-center space-x-4"
                      >
                        <div className="bg-heritage-saffron/10 text-heritage-saffron p-2.5 rounded-xl">
                          <DollarSign className="h-6 w-6" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-extrabold text-xs text-heritage-dark">
                            {TRANSLATIONS[language].card3_title}
                          </h4>
                          <p className="text-[10px] text-heritage-dark/60 font-semibold mt-0.5">
                            {TRANSLATIONS[language].card3_desc}
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-heritage-dark/30" />
                      </button>

                      {/* Card 4: My Products */}
                      <button
                        onClick={() => navigateTo('products')}
                        className="w-full text-left bg-white p-3.5 rounded-xl border border-heritage-beige shadow-sm hover:border-heritage-terracotta hover:bg-heritage-ivory transition flex items-center space-x-4"
                      >
                        <div className="bg-heritage-dark/10 text-heritage-dark p-2.5 rounded-xl">
                          <Package className="h-6 w-6 text-heritage-dark" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-extrabold text-xs text-heritage-dark">
                            {TRANSLATIONS[language].card4_title}
                          </h4>
                          <p className="text-[10px] text-heritage-dark/60 font-semibold mt-0.5">
                            {TRANSLATIONS[language].card4_desc}
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-heritage-dark/30" />
                      </button>

                      {/* Card 5: Find Buyers */}
                      <button
                        onClick={() => navigateTo('buyers')}
                        className="w-full text-left bg-white p-3.5 rounded-xl border border-heritage-beige shadow-sm hover:border-heritage-terracotta hover:bg-heritage-ivory transition flex items-center space-x-4"
                      >
                        <div className="bg-blue-100 text-blue-800 p-2.5 rounded-xl">
                          <Users className="h-6 w-6" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-extrabold text-xs text-heritage-dark">
                            {TRANSLATIONS[language].card5_title}
                          </h4>
                          <p className="text-[10px] text-heritage-dark/60 font-semibold mt-0.5">
                            {TRANSLATIONS[language].card5_desc}
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-heritage-dark/30" />
                      </button>

                    </div>

                    {/* Simplified Analytics Banner */}
                    <div className="bg-heritage-dark text-heritage-ivory p-4 rounded-xl space-y-2">
                      <div className="flex justify-between items-center border-b border-heritage-beige/10 pb-2">
                        <span className="text-xs font-extrabold text-heritage-saffron">My Progress</span>
                        <BarChart2 className="h-4 w-4 text-heritage-saffron" />
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-center py-1">
                        <div className="border-r border-heritage-beige/10">
                          <span className="block text-sm font-bold">140</span>
                          <span className="text-[9px] text-heritage-beige/60">Views</span>
                        </div>
                        <div>
                          <span className="block text-sm font-bold">₹12,800</span>
                          <span className="text-[9px] text-heritage-beige/60">Craft Sales</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* =========================================================================
                    SCREEN 5: AI PRODUCT STUDIO (BACKGROUND REMOVER)
                    ========================================================================= */}
                {appScreen === 'studio' && (
                  <div className="flex-1 flex flex-col justify-between overflow-y-auto p-4 space-y-4">
                    
                    <div className="space-y-1">
                      <button 
                        onClick={() => navigateTo('home')}
                        className="text-xs text-heritage-terracotta font-bold flex items-center space-x-1"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>{TRANSLATIONS[language].back}</span>
                      </button>
                      <h3 className="text-sm font-extrabold text-heritage-dark">
                        {TRANSLATIONS[language].studio_title}
                      </h3>
                      <p className="text-[10px] text-heritage-dark/60 font-semibold">
                        {TRANSLATIONS[language].studio_subtitle}
                      </p>
                    </div>

                    {/* Photo upload container */}
                    <div className="bg-white border-2 border-dashed border-heritage-beige rounded-2xl p-4 flex flex-col items-center justify-center min-h-60 relative overflow-hidden shadow-inner">
                      
                      {/* Scanning loading animation */}
                      {isEnhancing && (
                        <div className="absolute inset-0 bg-heritage-dark/80 z-20 flex flex-col items-center justify-center p-6 text-heritage-ivory space-y-4">
                          <RefreshCw className="h-10 w-10 text-heritage-saffron animate-spin" />
                          <span className="font-extrabold text-sm text-center">✨ AI Enhancing Product Image...</span>
                          
                          <div className="w-full space-y-2 text-left text-xs text-heritage-beige/80 pt-2">
                            <div className="flex items-center space-x-2">
                              {enhanceStep > 0 ? <CheckCircle2 className="h-4 w-4 text-heritage-green" /> : <div className="h-3.5 w-3.5 border rounded-full"></div>}
                              <span>Detecting product</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              {enhanceStep > 1 ? <CheckCircle2 className="h-4 w-4 text-heritage-green" /> : <div className="h-3.5 w-3.5 border rounded-full"></div>}
                              <span>Removing background</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              {enhanceStep > 2 ? <CheckCircle2 className="h-4 w-4 text-heritage-green" /> : <div className="h-3.5 w-3.5 border rounded-full"></div>}
                              <span>Improving lighting & details</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              {enhanceStep > 3 ? <CheckCircle2 className="h-4 w-4 text-heritage-green" /> : <div className="h-3.5 w-3.5 border rounded-full"></div>}
                              <span>Creating studio background</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              {enhanceStep > 4 ? <CheckCircle2 className="h-4 w-4 text-heritage-green" /> : <div className="h-3.5 w-3.5 border rounded-full"></div>}
                              <span>Preparing marketplace listing photo</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Upload photo workflow state */}
                      {!newProduct.image && !newProduct.rawImage ? (
                        <div className="text-center space-y-4">
                          <Upload className="h-10 w-10 text-heritage-terracotta mx-auto opacity-50" />
                          <div className="space-y-1">
                            <span className="font-bold text-xs block text-heritage-dark">Upload your product photo</span>
                            <span className="text-[10px] text-heritage-dark/50 block">Takes 5 seconds to process</span>
                          </div>
                          
                          {/* Action upload buttons */}
                          <div className="flex flex-col space-y-2">
                            <button 
                              onClick={() => {
                                setNewProduct(prev => ({ ...prev, rawImage: "/saree_raw.png" }));
                                triggerNotification("Sample raw image loaded.");
                              }}
                              className="bg-heritage-terracotta text-heritage-ivory text-xs font-bold py-2.5 px-4 rounded-xl shadow"
                            >
                              📁 Use Salem Saree Raw Image
                            </button>
                            <span className="text-[10px] text-heritage-dark/50">or click Choose Photo for gallery</span>
                          </div>
                        </div>
                      ) : (
                        /* Before/After slider implementation */
                        <div className="relative w-full h-56 rounded-xl overflow-hidden select-none bg-heritage-beige/20 border">
                          
                          {/* DRAGGABLE SLIDER COMPONENT */}
                          <div className="absolute inset-0 z-0">
                            {/* Original / Left Background (Raw) */}
                            <img 
                              src={newProduct.rawImage || "/saree_raw.png"} 
                              alt="Raw product" 
                              className="absolute inset-0 w-full h-full object-cover" 
                            />
                            
                            {/* Enhanced / Right overlay */}
                            <div 
                              className="absolute inset-y-0 right-0 overflow-hidden" 
                              style={{ left: `${sliderPosition}%` }}
                            >
                              <img 
                                src={newProduct.image || "/saree_enhanced.png"} 
                                alt="Enhanced product" 
                                className="absolute inset-0 w-full h-full object-cover max-w-none" 
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                              />
                            </div>

                            {/* Separator Slider Bar Handle */}
                            <div 
                              className="absolute inset-y-0 w-1 bg-white cursor-ew-resize z-10"
                              style={{ left: `${sliderPosition}%` }}
                            >
                              <div className="absolute top-1/2 -left-3 transform -translate-y-1/2 bg-heritage-terracotta text-heritage-ivory h-7 w-7 rounded-full flex items-center justify-center shadow-lg border border-white text-xs slider-handle">
                                <Sliders className="h-3.5 w-3.5" />
                              </div>
                            </div>

                            {/* Input range to facilitate drag controls */}
                            <input 
                              type="range"
                              min="0"
                              max="100"
                              value={sliderPosition}
                              onChange={(e) => setSliderPosition(e.target.value)}
                              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                            />
                          </div>

                          {/* Left Badge */}
                          <div className="absolute top-2 left-2 bg-red-600/90 text-white font-extrabold text-[9px] px-2 py-0.5 rounded shadow z-30">
                            {TRANSLATIONS[language].before}
                          </div>
                          
                          {/* Right Badge */}
                          <div className="absolute top-2 right-2 bg-heritage-green/90 text-white font-extrabold text-[9px] px-2 py-0.5 rounded shadow z-30">
                            ✨ {TRANSLATIONS[language].after}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Background selections */}
                    {(newProduct.image || newProduct.rawImage) && !isEnhancing && (
                      <div className="space-y-2">
                        <span className="text-xs font-bold text-heritage-dark block">{TRANSLATIONS[language].select_bg_style}</span>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { id: 'studio', label: 'Premium Studio' },
                            { id: 'village', label: 'Traditional Village' },
                            { id: 'plain', label: 'Minimal White' }
                          ].map(bg => (
                            <button
                              key={bg.id}
                              onClick={() => {
                                setNewProduct(prev => ({ ...prev, bgStyle: bg.id }));
                                triggerNotification(`Style changed to ${bg.label}`);
                              }}
                              className={`p-2 rounded-lg text-[10px] font-bold border transition ${
                                newProduct.bgStyle === bg.id ? 'bg-heritage-terracotta/10 border-heritage-terracotta text-heritage-terracotta shadow-xs' : 'bg-white border-heritage-beige text-heritage-dark'
                              }`}
                            >
                              {bg.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Action Panel */}
                    <div className="pt-2">
                      {!newProduct.image && newProduct.rawImage ? (
                        <button
                          onClick={triggerAIEnhancement}
                          className="w-full bg-heritage-terracotta hover:bg-heritage-terracotta/90 text-white font-bold py-3.5 rounded-xl text-xs shadow-md"
                        >
                          ✨ Start AI Product Studio relighting
                        </button>
                      ) : newProduct.image ? (
                        <div className="space-y-2">
                          <button
                            onClick={() => navigateTo('voice')}
                            className="w-full bg-heritage-green hover:bg-heritage-green/90 text-white font-bold py-3.5 rounded-xl text-xs shadow-md flex items-center justify-center space-x-1"
                          >
                            <span>Continue to Voice Cataloger</span>
                            <ChevronRight className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => setNewProduct(prev => ({ ...prev, image: null, rawImage: null }))}
                            className="w-full bg-white text-heritage-dark border border-heritage-beige font-semibold py-2.5 rounded-xl text-[11px]"
                          >
                            Upload a different photo
                          </button>
                        </div>
                      ) : (
                        <div className="text-center text-[10px] text-heritage-dark/40 font-semibold italic">Upload/select a raw photograph above to start.</div>
                      )}
                    </div>
                  </div>
                )}

                {/* =========================================================================
                    SCREEN 6: VOICE CATALOGER (DESCRIBE CRAFT WITH NATIVE SPEECH)
                    ========================================================================= */}
                {appScreen === 'voice' && (
                  <div className="flex-1 flex flex-col justify-between overflow-y-auto p-4 space-y-4">
                    
                    <div className="space-y-1">
                      <button 
                        onClick={() => navigateTo('studio')}
                        className="text-xs text-heritage-terracotta font-bold flex items-center space-x-1"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>{TRANSLATIONS[language].back}</span>
                      </button>
                      <h3 className="text-sm font-extrabold text-heritage-dark">
                        {TRANSLATIONS[language].voice_title}
                      </h3>
                      <p className="text-[10px] text-heritage-dark/60 font-semibold">
                        {TRANSLATIONS[language].voice_subtitle}
                      </p>
                    </div>

                    {/* Microphone Pulse Waveform Card */}
                    <div className="bg-white border rounded-2xl p-6 flex flex-col items-center justify-center min-h-64 shadow-premium relative">
                      
                      {isTranscribing && (
                        <div className="absolute inset-0 bg-heritage-dark/90 z-20 flex flex-col items-center justify-center p-6 text-heritage-ivory space-y-4 rounded-2xl">
                          <RefreshCw className="h-10 w-10 text-heritage-green animate-spin" />
                          <span className="font-extrabold text-sm text-center">✨ AI converting voice speech...</span>
                          <span className="text-[10px] text-heritage-beige/70 italic text-center">Transcribing and translating Tamil/Hindi parameters...</span>
                        </div>
                      )}

                      {isRecording ? (
                        <div className="space-y-6 text-center w-full">
                          <span className="text-red-500 font-extrabold text-xs animate-pulse block">
                            🔴 {TRANSLATIONS[language].listening} (0:0{recordDuration})
                          </span>
                          
                          {/* Animated Sound Waveform */}
                          <div className="flex justify-center items-end space-x-1 h-14 py-1">
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((bar) => (
                              <div 
                                key={bar} 
                                className="w-1 bg-heritage-terracotta rounded-full wave-bar"
                              ></div>
                            ))}
                          </div>

                          <div className="bg-heritage-ivory p-3 rounded-xl border border-heritage-beige text-[11px] font-semibold text-heritage-dark/70 text-left">
                            <span className="font-extrabold text-heritage-terracotta block mb-0.5">Speaking:</span>
                            {language === 'tamil' ? "இது கைத்தறியில் செய்யப்பட்ட பருத்தி புடவை. சேலம் பகுதியில் தயாரிக்கப்பட்டது..." : "यह सूती साड़ी हस्तनिर्मित है, इसे सलेम में बुना गया है..."}
                          </div>

                          <button
                            onClick={() => triggerVoiceCataloging("இது கைத்தறியில் செய்யப்பட்ட பருத்தி புடவை. சேலம் பகுதியில் தயாரிக்கப்பட்டது. இயற்கையான நிறங்கள் பயன்படுத்தப்பட்டுள்ளன.")}
                            className="bg-heritage-dark hover:bg-heritage-dark/95 text-white font-bold py-2.5 px-6 rounded-full text-xs shadow-md"
                          >
                            ⏹️ Stop & Parse
                          </button>
                        </div>
                      ) : (
                        <div className="text-center space-y-6">
                          <div className="mx-auto h-20 w-20 bg-heritage-terracotta/10 text-heritage-terracotta border border-heritage-terracotta/20 rounded-full flex items-center justify-center shadow-lg relative">
                            <Mic className="h-10 w-10" />
                          </div>
                          
                          <div className="space-y-1">
                            <span className="font-bold text-xs block text-heritage-dark">Describe your craft naturally</span>
                            <span className="text-[10px] text-heritage-dark/60 block">e.g., "This is a handwoven saree, Salem origin, natural cotton..."</span>
                          </div>

                          <div className="flex flex-col space-y-2">
                            <button
                              onClick={() => setIsRecording(true)}
                              className="bg-heritage-terracotta text-heritage-ivory font-bold px-6 py-3.5 rounded-xl text-xs shadow hover:bg-heritage-terracotta/90 flex items-center justify-center space-x-2"
                            >
                              <Mic className="h-4 w-4" />
                              <span>{TRANSLATIONS[language].tap_speak}</span>
                            </button>
                            <span className="text-[10px] text-heritage-dark/40 font-semibold block">OR click guided timeline to simulate auto-drive</span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="text-[10px] text-heritage-dark/50 bg-heritage-beige/30 p-3 rounded-lg text-center font-medium">
                      🔒 Your recording is processed securely on device and in local regional languages.
                    </div>
                  </div>
                )}

                {/* =========================================================================
                    SCREEN 7: DRAFT PREVIEW & MANUAL EDIT (MULTILINGUAL CATALOG SHEET)
                    ========================================================================= */}
                {appScreen === 'preview' && (
                  <div className="flex-1 flex flex-col justify-between overflow-y-auto p-4 space-y-4">
                    
                    <div className="space-y-1">
                      <h3 className="text-sm font-extrabold text-heritage-dark flex items-center justify-between">
                        <span>Product Catalog Detail</span>
                        <span className="text-[9px] bg-heritage-green/10 text-heritage-green px-2 py-0.5 rounded-full font-black border border-heritage-green/20">AI Parsed</span>
                      </h3>
                      <p className="text-[10px] text-heritage-dark/60 font-semibold">Review how your craft looks on the digital marketplace.</p>
                    </div>

                    {/* Multilingual language tabs */}
                    <div className="bg-heritage-beige/40 p-1 rounded-xl flex space-x-1 border">
                      {[
                        { id: 'english', label: '🇬🇧 Eng' },
                        { id: 'tamil', label: '🇮🇳 தமிழ்' },
                        { id: 'hindi', label: '🇮🇳 हिंदी' }
                      ].map(t => (
                        <button
                          key={t.id}
                          onClick={() => setCatalogLanguageTab(t.id)}
                          className={`flex-1 text-[10px] font-bold py-1.5 rounded-lg transition ${
                            catalogLanguageTab === t.id ? 'bg-white text-heritage-terracotta shadow-xs' : 'text-heritage-dark/60'
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>

                    {/* Pre-populated Catalog fields */}
                    <div className="space-y-3 bg-white p-3 rounded-xl border">
                      
                      {/* Interactive speak aloud button for this catalog entry */}
                      <button 
                        onClick={() => {
                          const name = catalogLanguageTab === 'tamil' ? newProduct.nameTamil : catalogLanguageTab === 'hindi' ? newProduct.nameHindi : newProduct.name;
                          const desc = catalogLanguageTab === 'tamil' ? newProduct.descriptionTamil : catalogLanguageTab === 'hindi' ? newProduct.descriptionHindi : newProduct.description;
                          speakText(`${name}. ${desc}`, catalogLanguageTab);
                        }}
                        className="w-full bg-heritage-saffron/15 hover:bg-heritage-saffron/20 text-heritage-dark text-[10px] font-bold py-1.5 px-3 rounded-lg flex items-center justify-center space-x-1.5"
                      >
                        <Volume2 className="h-3.5 w-3.5 text-heritage-saffron" />
                        <span>🔊 Play Spoken Catalog ({catalogLanguageTab})</span>
                      </button>

                      {/* Display image preview */}
                      <div className="flex space-x-2">
                        <img 
                          src={newProduct.image || "/saree_enhanced.png"} 
                          alt="Enhanced preview" 
                          className="h-16 w-16 object-cover rounded-lg border bg-heritage-ivory" 
                        />
                        <div className="flex-1 min-w-0">
                          <label className="text-[9px] text-heritage-dark/50 block font-bold">Generated Product Name</label>
                          <span className="text-xs font-black text-heritage-dark truncate block">
                            {catalogLanguageTab === 'tamil' ? newProduct.nameTamil || "கைத்தறி பருத்தி புடவை" :
                             catalogLanguageTab === 'hindi' ? newProduct.nameHindi || "हस्तनिर्मित सूती साड़ी" :
                             newProduct.name || "Handwoven Cotton Saree"}
                          </span>
                          <span className="text-[9px] font-semibold text-heritage-terracotta bg-heritage-terracotta/5 border border-heritage-terracotta/10 px-1.5 py-0.2 rounded w-fit block mt-1">
                            {newProduct.category}
                          </span>
                        </div>
                      </div>

                      <div>
                        <label className="text-[9px] text-heritage-dark/50 block font-bold">Auto Description</label>
                        <p className="text-[11px] text-heritage-dark/70 font-semibold leading-relaxed">
                          {catalogLanguageTab === 'tamil' ? newProduct.descriptionTamil || "சேலம் பகுதியில் 100% இயற்கை பருத்தி மற்றும் சூழலுக்கு உகந்த இயற்கை சாயங்களைப் பயன்படுத்தி நேர்த்தியாக வடிவமைக்கப்பட்டது." :
                           catalogLanguageTab === 'hindi' ? newProduct.descriptionHindi || "सलेम, तमिलनाडु में 100% जैविक कपास और पर्यावरण के अनुकूल प्राकृतिक रंगों का उपयोग करके तैयार की गई है।" :
                           newProduct.description || "Lovingly crafted in Salem, Tamil Nadu, using 100% organic cotton and eco-friendly natural dyes."}
                        </p>
                      </div>

                      {/* Attributes */}
                      <div className="grid grid-cols-2 gap-2 text-[10px] border-t pt-2 mt-2">
                        <div>
                          <strong className="block text-heritage-dark/50 font-bold">Material</strong>
                          <span className="font-semibold">{newProduct.material || "Organic Cotton"}</span>
                        </div>
                        <div>
                          <strong className="block text-heritage-dark/50 font-bold">Craft Type</strong>
                          <span className="font-semibold">{newProduct.craftType || "Handloom Weaving"}</span>
                        </div>
                        <div>
                          <strong className="block text-heritage-dark/50 font-bold">Origin</strong>
                          <span className="font-semibold">{newProduct.origin || "Salem, Tamil Nadu"}</span>
                        </div>
                        <div>
                          <strong className="block text-heritage-dark/50 font-bold">Quantity</strong>
                          <span className="font-semibold">{newProduct.quantity || 12} units</span>
                        </div>
                      </div>
                    </div>

                    {/* Price Tag Row */}
                    <div className="bg-heritage-green/5 border border-heritage-green/20 p-3 rounded-xl flex items-center justify-between">
                      <div>
                        <span className="text-[9px] font-bold text-heritage-dark/50 block">Pricing Suggested By AI</span>
                        <strong className="text-base font-black text-heritage-green">{newProduct.price > 0 ? `₹${newProduct.price}` : "Not checked"}</strong>
                        <span className="text-[9px] text-heritage-dark/60 font-semibold block">{newProduct.priceRange}</span>
                      </div>
                      <button
                        onClick={() => navigateTo('pricing')}
                        className="bg-white border border-heritage-green text-heritage-green text-[10px] font-bold px-3 py-1.5 rounded-lg shadow-2xs hover:bg-heritage-green/5"
                      >
                        📊 Adjust / Calculate Price
                      </button>
                    </div>

                    {/* Publish Actions */}
                    <div className="flex space-x-2 pt-2 border-t">
                      <button
                        onClick={() => navigateTo('home')}
                        className="flex-1 bg-white border font-bold text-heritage-dark text-xs py-3 rounded-xl"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={publishProductToCatalog}
                        className="flex-1 bg-heritage-terracotta hover:bg-heritage-terracotta/90 text-white font-bold text-xs py-3 rounded-xl shadow-md"
                      >
                        🚀 {TRANSLATIONS[language].publish}
                      </button>
                    </div>

                  </div>
                )}

                {/* =========================================================================
                    SCREEN 8: AI PRICE CALCULATOR & GAUGE METER
                    ========================================================================= */}
                {appScreen === 'pricing' && (
                  <div className="flex-1 flex flex-col justify-between overflow-y-auto p-4 space-y-4">
                    
                    <div className="space-y-1">
                      <button 
                        onClick={() => navigateTo('preview')}
                        className="text-xs text-heritage-terracotta font-bold flex items-center space-x-1"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>{TRANSLATIONS[language].back}</span>
                      </button>
                      <h3 className="text-sm font-extrabold text-heritage-dark">
                        {TRANSLATIONS[language].price_title}
                      </h3>
                      <p className="text-[10px] text-heritage-dark/60 font-semibold">
                        {TRANSLATIONS[language].price_subtitle}
                      </p>
                    </div>

                    {/* Numeric Inputs */}
                    <div className="bg-white p-3.5 rounded-xl border space-y-3">
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[9px] font-bold text-heritage-dark/50 block mb-1">Material Cost (₹)</label>
                          <input 
                            type="number"
                            value={newProduct.materialCost || ''}
                            onChange={(e) => setNewProduct(prev => ({ ...prev, materialCost: Number(e.target.value) }))}
                            className="w-full bg-heritage-ivory border px-2.5 py-1.5 rounded-lg text-xs font-bold"
                            placeholder="1200"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] font-bold text-heritage-dark/50 block mb-1">Labor hours spent</label>
                          <input 
                            type="number"
                            value={newProduct.timeSpent || ''}
                            onChange={(e) => setNewProduct(prev => ({ ...prev, timeSpent: Number(e.target.value) }))}
                            className="w-full bg-heritage-ivory border px-2.5 py-1.5 rounded-lg text-xs font-bold"
                            placeholder="14"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[9px] font-bold text-heritage-dark/50 block mb-1">Quantity</label>
                          <input 
                            type="number"
                            value={newProduct.quantity || ''}
                            onChange={(e) => setNewProduct(prev => ({ ...prev, quantity: Number(e.target.value) }))}
                            className="w-full bg-heritage-ivory border px-2.5 py-1.5 rounded-lg text-xs font-bold"
                            placeholder="12"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] font-bold text-heritage-dark/50 block mb-1">Craft Complexity</label>
                          <select 
                            value={newProduct.complexity}
                            onChange={(e) => setNewProduct(prev => ({ ...prev, complexity: e.target.value }))}
                            className="w-full bg-heritage-ivory border px-2.5 py-1.5 rounded-lg text-xs font-bold"
                          >
                            <option value="Low">Low (Simple)</option>
                            <option value="Medium">Medium (Average)</option>
                            <option value="High">High (Extremely Detailed)</option>
                          </select>
                        </div>
                      </div>

                      <button
                        onClick={calculateFairPrice}
                        className="w-full bg-heritage-terracotta text-heritage-ivory font-bold py-2 rounded-lg text-[11px] shadow-sm"
                      >
                        Calculate Fair Price建议
                      </button>

                    </div>

                    {/* Suggested price readout */}
                    <div className="bg-heritage-green/5 border border-heritage-green/20 p-4 rounded-xl space-y-4">
                      
                      {/* Play explanation audio in Selected Language */}
                      <button 
                        onClick={() => {
                          const expl = language === 'tamil' ? 
                            `இந்த சேலம் பருத்தி புடவைக்கு பரிந்துரைக்கப்படும் விலை ₹2200 முதல் ₹2700 வரை ஆகும்.` : 
                            `इस सलेम सूती साड़ी के लिए अनुशंसित मूल्य ₹2200 से ₹2700 है।`;
                          speakText(expl, language);
                        }}
                        className="w-full bg-white border text-heritage-dark text-[10px] font-bold py-1.5 px-3 rounded-lg flex items-center justify-center space-x-1"
                      >
                        <Volume2 className="h-3.5 w-3.5 text-heritage-green" />
                        <span>🔊 Play Price Explanation ({language === 'tamil' ? 'தமிழ்' : language === 'hindi' ? 'हिंदी' : 'English'})</span>
                      </button>

                      <div className="flex justify-between items-center">
                        <div>
                          <span className="text-[10px] font-bold text-heritage-dark/50 block">Suggested Retail Selling Range</span>
                          <span className="text-base font-extrabold text-heritage-green">{newProduct.priceRange || "₹2,200 – ₹2,700"}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] font-bold text-heritage-dark/50 block">Ideal Price Target</span>
                          <span className="text-base font-extrabold text-heritage-dark">₹{newProduct.price || 2450}</span>
                        </div>
                      </div>

                      {/* Visual gauge low-fair-premium */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[8px] font-bold text-heritage-dark/50 uppercase">
                          <span>Low (Underpriced)</span>
                          <span className="text-heritage-green">Fair suggestions range</span>
                          <span>Premium</span>
                        </div>
                        
                        {/* Gauge bar container */}
                        <div className="h-2 w-full bg-heritage-beige rounded-full overflow-hidden flex">
                          <div className="h-full w-1/4 bg-red-400"></div>
                          <div className="h-full w-2/4 bg-heritage-green relative">
                            {/* Pin handle showing our select spot */}
                            <div className="absolute top-0 right-1/4 h-2 w-1.5 bg-heritage-dark rounded-full"></div>
                          </div>
                          <div className="h-full w-1/4 bg-yellow-400"></div>
                        </div>
                      </div>

                      <p className="text-[9px] text-heritage-dark/60 font-semibold leading-relaxed">
                        {TRANSLATIONS[language].price_explanation}
                      </p>
                    </div>

                    <button
                      onClick={() => navigateTo('preview')}
                      className="w-full bg-heritage-dark text-white font-bold py-3 rounded-xl text-xs"
                    >
                      Accept Suggested Price
                    </button>
                  </div>
                )}

                {/* =========================================================================
                    SCREEN 9: SUCCESS ONBOARDING LISTING COMPLETE
                    ========================================================================= */}
                {appScreen === 'success' && (
                  <div className="flex-1 flex flex-col justify-between p-6 text-center">
                    <div className="my-auto space-y-6">
                      
                      {/* Confetti celebration icon */}
                      <div className="mx-auto h-20 w-20 bg-heritage-green/10 text-heritage-green border-2 border-heritage-green/20 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                        <CheckCircle2 className="h-10 w-10" />
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-lg font-black text-heritage-dark">Your Product is now Live!</h3>
                        <p className="text-xs text-heritage-dark/70 font-semibold leading-relaxed">
                          Your handicraft is published on the digital bazaar database and immediately matched with B2B buyer requirements.
                        </p>
                      </div>

                      {/* Display small card preview */}
                      <div className="bg-white p-3 rounded-xl border border-heritage-beige flex items-center space-x-3 text-left max-w-xs mx-auto">
                        <img src="/saree_enhanced.png" alt="Live product" className="h-12 w-12 object-cover rounded-lg border bg-heritage-ivory" />
                        <div>
                          <strong className="text-xs font-black text-heritage-dark block">Handwoven Cotton Saree</strong>
                          <span className="text-[10px] font-bold text-heritage-green block">₹2,450 (12 available)</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <button
                        onClick={() => navigateTo('buyers')}
                        className="w-full bg-heritage-terracotta hover:bg-heritage-terracotta/90 text-white font-bold py-3.5 rounded-xl text-xs shadow-md flex items-center justify-center space-x-1"
                      >
                        <span>🤝 Connect with Matching Buyers</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => navigateTo('home')}
                        className="w-full bg-white text-heritage-dark border border-heritage-beige font-bold py-2.5 rounded-xl text-[11px]"
                      >
                        Return to Home Dashboard
                      </button>
                    </div>
                  </div>
                )}

                {/* =========================================================================
                    SCREEN 10: INVENTORY MANAGER
                    ========================================================================= */}
                {appScreen === 'products' && (
                  <div className="flex-1 flex flex-col justify-between overflow-y-auto p-4 space-y-3">
                    
                    <div className="flex justify-between items-center">
                      <button 
                        onClick={() => navigateTo('home')}
                        className="text-xs text-heritage-terracotta font-bold flex items-center space-x-1"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>{TRANSLATIONS[language].back}</span>
                      </button>
                      <h3 className="text-sm font-extrabold text-heritage-dark">
                        {TRANSLATIONS[language].inv_title} ({products.length})
                      </h3>
                    </div>

                    {/* Stock listing loop */}
                    <div className="space-y-3 flex-1 overflow-y-auto pr-1">
                      {products.map((p) => (
                        <div key={p.id} className="bg-white p-3 rounded-xl border border-heritage-beige shadow-sm space-y-2">
                          <div className="flex space-x-3">
                            <img src={p.image} alt={p.name} className="h-14 w-14 object-cover rounded-lg border bg-heritage-ivory" />
                            <div className="flex-1 min-w-0">
                              <h4 className="font-extrabold text-xs text-heritage-dark truncate">
                                {language === 'tamil' ? p.nameTamil || p.name : language === 'hindi' ? p.nameHindi || p.name : p.name}
                              </h4>
                              
                              <div className="flex justify-between items-center mt-1">
                                <span className="text-[10px] font-bold text-heritage-green">₹{p.price.toLocaleString('en-IN')}</span>
                                
                                <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded ${
                                  p.quantity <= 2 ? 'bg-red-100 text-red-700 animate-pulse' : 'bg-green-100 text-green-700'
                                }`}>
                                  {p.quantity <= 2 ? `${TRANSLATIONS[language].low_stock}: ${p.quantity}` : `${p.quantity} Available`}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Quick Actions Panel */}
                          <div className="flex justify-end space-x-1.5 border-t pt-2">
                            <button 
                              onClick={() => triggerNotification("Edit mode is simulated for prototype")}
                              className="text-[9px] font-bold text-heritage-dark/60 bg-heritage-ivory border px-2 py-1 rounded hover:bg-heritage-beige"
                            >
                              Edit
                            </button>
                            <button 
                              onClick={() => triggerNotification("Craft duplicated in drafts")}
                              className="text-[9px] font-bold text-heritage-dark/60 bg-heritage-ivory border px-2 py-1 rounded hover:bg-heritage-beige"
                            >
                              Duplicate
                            </button>
                            <button 
                              onClick={() => {
                                setProducts(prev => prev.map(item => item.id === p.id ? { ...item, quantity: 0 } : item));
                                triggerNotification("Marked as Sold");
                              }}
                              disabled={p.quantity === 0}
                              className={`text-[9px] font-bold px-2 py-1 rounded border ${
                                p.quantity === 0 ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed' : 'bg-heritage-green/10 text-heritage-green hover:bg-heritage-green/20'
                              }`}
                            >
                              {p.quantity === 0 ? 'Sold Out' : TRANSLATIONS[language].sold}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => {
                        setNewProduct({
                          image: null,
                          rawImage: null,
                          bgStyle: 'studio',
                          name: '',
                          nameTamil: '',
                          nameHindi: '',
                          description: '',
                          descriptionTamil: '',
                          descriptionHindi: '',
                          category: 'Handloom',
                          material: '',
                          craftType: '',
                          origin: '',
                          price: 0,
                          priceRange: '₹0 – ₹0',
                          materialCost: 0,
                          timeSpent: 0,
                          quantity: 1,
                          complexity: 'Medium',
                          tags: []
                        });
                        navigateTo('studio');
                      }}
                      className="w-full bg-heritage-terracotta text-white font-bold py-3.5 rounded-xl text-xs flex items-center justify-center space-x-1"
                    >
                      <Plus className="h-4 w-4" />
                      <span>List Another Craft Item</span>
                    </button>

                  </div>
                )}

                {/* =========================================================================
                    SCREEN 11: BUYER MATCHMAKING PAGE
                    ========================================================================= */}
                {appScreen === 'buyers' && (
                  <div className="flex-1 flex flex-col justify-between overflow-y-auto p-4 space-y-3">
                    
                    <div className="flex justify-between items-center">
                      <button 
                        onClick={() => navigateTo('home')}
                        className="text-xs text-heritage-terracotta font-bold flex items-center space-x-1"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>{TRANSLATIONS[language].back}</span>
                      </button>
                      <h3 className="text-sm font-extrabold text-heritage-dark">
                        {TRANSLATIONS[language].buyers_title}
                      </h3>
                    </div>

                    <p className="text-[10px] text-heritage-dark/60 font-semibold leading-relaxed">
                      {TRANSLATIONS[language].buyers_subtitle}
                    </p>

                    {/* Buyer card list */}
                    <div className="space-y-3 flex-1 overflow-y-auto pr-1">
                      {MOCK_BUYERS.map((b) => {
                        // Compute score against the first item in catalog (Salem saree)
                        const targetProdId = products[0]?.id || "prod-1";
                        const matchDetail = b.matches[targetProdId] || b.matches["prod-1"];
                        const isSent = proposalSentStatus[`${b.id}-${targetProdId}`] === 'sent';
                        const isSending = proposalSentStatus[`${b.id}-${targetProdId}`] === 'sending';
                        
                        return (
                          <div key={b.id} className="bg-white p-3 rounded-xl border border-heritage-beige shadow-sm space-y-3">
                            <div className="flex justify-between items-start">
                              <div className="flex items-center space-x-2.5">
                                <span className="text-2xl">{b.avatar}</span>
                                <div>
                                  <h4 className="font-extrabold text-xs text-heritage-dark">{b.name}</h4>
                                  <span className="text-[9px] text-heritage-dark/50 block font-semibold">{b.location}</span>
                                </div>
                              </div>

                              {/* AI compatibility match badge */}
                              <div className="text-right">
                                <span className="text-[8px] font-bold text-heritage-dark/40 uppercase block">AI Match</span>
                                <span className="text-xs font-black text-heritage-green">{matchDetail?.score || 60}%</span>
                              </div>
                            </div>

                            <div className="text-[10px] space-y-1 bg-heritage-ivory p-2 rounded-lg border border-dashed text-heritage-dark/70 font-semibold">
                              <div>
                                <span className="text-heritage-terracotta text-[9px] font-bold block">{TRANSLATIONS[language].looking_for}:</span>
                                <span>{language === 'tamil' ? b.lookingForTamil : language === 'hindi' ? b.lookingForHindi : b.lookingFor}</span>
                              </div>
                              <div className="mt-1">
                                <span className="text-[9px] font-bold text-heritage-dark/50 block">{TRANSLATIONS[language].why_match}:</span>
                                <ul className="list-disc list-inside text-[9px] text-heritage-green pl-1 font-semibold space-y-0.5">
                                  {(language === 'tamil' ? matchDetail?.reasonsTamil : language === 'hindi' ? matchDetail?.reasonsHindi : matchDetail?.reasons)?.slice(0, 2).map((r, i) => (
                                    <li key={i} className="truncate">{r}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            {/* Action to dispatch catalog details */}
                            <button
                              disabled={isSent || isSending}
                              onClick={() => sendBuyerProposal(b.id, targetProdId)}
                              className={`w-full py-2.5 rounded-lg font-bold text-xs shadow-2xs transition ${
                                isSent ? 'bg-heritage-green/10 text-heritage-green cursor-default border border-heritage-green/20' :
                                isSending ? 'bg-zinc-200 text-zinc-500 cursor-wait' : 'bg-heritage-terracotta text-heritage-ivory hover:bg-heritage-terracotta/90'
                              }`}
                            >
                              {isSent ? `✓ ${TRANSLATIONS[language].proposal_sent}` :
                               isSending ? 'Transmitting details...' :
                               TRANSLATIONS[language].send_proposal}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* =========================================================================
                    SCREEN 12: ARTISAN PROFILE (CRAFT STORY VOICE TRANSFORMATION)
                    ========================================================================= */}
                {appScreen === 'profile' && (
                  <div className="flex-1 flex flex-col justify-between overflow-y-auto p-4 space-y-4">
                    
                    <div className="space-y-1">
                      <button 
                        onClick={() => navigateTo('home')}
                        className="text-xs text-heritage-terracotta font-bold flex items-center space-x-1"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>{TRANSLATIONS[language].back}</span>
                      </button>
                      <h3 className="text-sm font-extrabold text-heritage-dark">
                        {TRANSLATIONS[language].profile}
                      </h3>
                    </div>

                    {/* Profile Banner */}
                    <div className="bg-white p-4 rounded-xl border text-center space-y-3">
                      <div className="relative w-20 h-20 mx-auto">
                        <img src="/artisan_lakshmi.png" alt="Lakshmi profile" className="h-full w-full object-cover rounded-full border-2 border-heritage-saffron" />
                        <span className="absolute bottom-0 right-0 bg-heritage-green text-white text-[9px] px-1.5 rounded-full border">Active</span>
                      </div>
                      
                      <div>
                        <h4 className="font-extrabold text-sm text-heritage-dark">Lakshmi Swaminathan</h4>
                        <span className="text-[10px] text-heritage-dark/50 block font-semibold">Salem Handloom Weaving Society</span>
                        <span className="text-[9px] bg-heritage-beige text-heritage-dark/70 font-semibold px-2 py-0.5 rounded-full mt-1.5 inline-block">
                          📍 Salem District, Tamil Nadu
                        </span>
                      </div>
                    </div>

                    {/* Craft Story Voice Converter */}
                    <div className="bg-white p-4 rounded-xl border space-y-3 text-left">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-heritage-terracotta uppercase">My Craft Story</span>
                        <span className="text-[8px] bg-heritage-green/10 text-heritage-green px-1.5 rounded font-black">AI Translated</span>
                      </div>
                      
                      <p className="text-[11px] text-heritage-dark/70 font-semibold leading-relaxed italic">
                        "Meet Lakshmi, a 4th generation handloom weaver from rural Salem. Learning the art from her grandmother at age 10, she weaves natural dye cotton threads into sarees that tell historical folk legends."
                      </p>
                      
                      <button 
                        onClick={() => triggerNotification("Feature simulated. Voice-to-Artisan story creates a emotional connection.")}
                        className="w-full bg-heritage-ivory border text-heritage-dark text-[10px] font-bold py-2 rounded-lg"
                      >
                        🎙️ Speak to Update My Story
                      </button>
                    </div>

                    {/* General Specs */}
                    <div className="bg-white p-3.5 rounded-xl border text-xs space-y-2 text-heritage-dark/70 font-semibold">
                      <div className="flex justify-between">
                        <span>Experience:</span>
                        <strong className="text-heritage-dark">22 Years</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Preferred Language:</span>
                        <strong className="text-heritage-dark">Tamil (தமிழ்)</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Products Online:</span>
                        <strong className="text-heritage-dark">3 active listings</strong>
                      </div>
                    </div>
                  </div>
                )}

                {/* =========================================================================
                    SCREEN 13: ACCESSIBILITY & APP SETTINGS
                    ========================================================================= */}
                {appScreen === 'settings' && (
                  <div className="flex-1 flex flex-col justify-between overflow-y-auto p-4 space-y-4">
                    
                    <div className="space-y-1">
                      <button 
                        onClick={() => navigateTo('home')}
                        className="text-xs text-heritage-terracotta font-bold flex items-center space-x-1"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>{TRANSLATIONS[language].back}</span>
                      </button>
                      <h3 className="text-sm font-extrabold text-heritage-dark">
                        {TRANSLATIONS[language].settings}
                      </h3>
                    </div>

                    {/* Accessibility details */}
                    <div className="bg-white p-4 rounded-xl border space-y-4 text-left">
                      <span className="text-xs font-bold text-heritage-terracotta block border-b pb-1.5">Accessibility Preferences</span>
                      
                      {/* Text size selector */}
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-heritage-dark/60 block">Text Size Display</label>
                        <div className="grid grid-cols-3 gap-2">
                          {['normal', 'large', 'xlarge'].map(sz => (
                            <button
                              key={sz}
                              onClick={() => {
                                setTextSize(sz);
                                triggerNotification(`Font size set to ${sz}`);
                              }}
                              className={`py-1.5 rounded-lg text-[10px] font-bold capitalize border ${
                                textSize === sz ? 'bg-heritage-terracotta/15 border-heritage-terracotta text-heritage-terracotta' : 'bg-white'
                              }`}
                            >
                              {sz}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Voice guidance toggle */}
                      <div className="flex justify-between items-center py-1">
                        <div>
                          <label className="text-[10px] font-bold text-heritage-dark/60 block">🔊 Screen Voice Reader</label>
                          <span className="text-[9px] text-heritage-dark/40 font-semibold">Narrates screen labels in native tongue</span>
                        </div>
                        <input 
                          type="checkbox"
                          checked={voiceGuidance}
                          onChange={(e) => setVoiceGuidance(e.target.checked)}
                          className="h-4 w-4 text-heritage-terracotta"
                        />
                      </div>

                      {/* Mode switch */}
                      <div className="space-y-2 pt-2">
                        <label className="text-[10px] font-bold text-heritage-dark/60 block">App Mode</label>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => setAccessibilityMode('tap')}
                            className={`py-2 rounded-lg text-[10px] font-bold border ${accessibilityMode === 'tap' ? 'border-heritage-green bg-heritage-green/10 text-heritage-green' : 'bg-white'}`}
                          >
                            👆 Normal Tap Mode
                          </button>
                          <button
                            onClick={() => setAccessibilityMode('voice')}
                            className={`py-2 rounded-lg text-[10px] font-bold border ${accessibilityMode === 'voice' ? 'border-heritage-green bg-heritage-green/10 text-heritage-green' : 'bg-white'}`}
                          >
                            🎙️ Voice First Mode
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Privacy Section */}
                    <div className="bg-heritage-ivory p-3.5 rounded-xl border text-[10px] text-heritage-dark/60 leading-relaxed font-semibold">
                      <span className="font-extrabold text-heritage-dark block mb-1">🔒 Simple Data Privacy Guarantee</span>
                      Your photo scans, location markers, and voice notes belong completely to you. We do not store personal cellular details.
                    </div>

                    <button
                      onClick={() => navigateTo('home')}
                      className="w-full bg-heritage-dark text-white font-bold py-3 rounded-xl text-xs"
                    >
                      Apply & Return
                    </button>
                  </div>
                )}

                {/* =========================================================================
                    SCREEN 14: VISUAL STEP HELP SYSTEM
                    ========================================================================= */}
                {appScreen === 'help' && (
                  <div className="flex-1 flex flex-col justify-between overflow-y-auto p-4 space-y-4">
                    
                    <div className="space-y-1">
                      <button 
                        onClick={() => navigateTo('home')}
                        className="text-xs text-heritage-terracotta font-bold flex items-center space-x-1"
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>{TRANSLATIONS[language].back}</span>
                      </button>
                      <h3 className="text-sm font-extrabold text-heritage-dark flex items-center space-x-1">
                        <HelpCircle className="h-4.5 w-4.5 text-heritage-terracotta" />
                        <span>{TRANSLATIONS[language].help}</span>
                      </h3>
                    </div>

                    {/* Step guidance */}
                    <div className="space-y-3 flex-1 overflow-y-auto pr-1">
                      {(HELP_STEPS[language] || HELP_STEPS['english']).map((s) => (
                        <div key={s.step} className="bg-white p-3 rounded-xl border flex space-x-3 items-start">
                          <div className="bg-heritage-saffron text-heritage-ivory h-6 w-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0">
                            {s.step}
                          </div>
                          <div>
                            <strong className="block text-xs font-extrabold text-heritage-dark">{s.title}</strong>
                            <p className="text-[10px] text-heritage-dark/60 font-semibold leading-relaxed mt-0.5">{s.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Big red emergency help button */}
                    <button
                      onClick={() => speakText(
                        language === 'tamil' ? 
                          "வணக்கம், உதவி மையத்துடன் இணைக்கப்படுகிறீர்கள். காத்திருக்கவும்." : 
                          "नमस्ते, सहायता केंद्र से संपर्क किया जा रहा है।", language
                      )}
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-xl text-xs shadow-md flex items-center justify-center space-x-2"
                    >
                      <Volume2 className="h-4 w-4" />
                      <span>🎙️ Speak to Live Assistant / உதவி தேவை</span>
                    </button>
                  </div>
                )}

                {/* =========================================================================
                    MOBILE BOTTOM NAVIGATION CONTROLLER
                    ========================================================================= */}
                {appScreen !== 'lang_select' && appScreen !== 'acc_select' && appScreen !== 'onboarding' && (
                  <nav className="bg-white border-t border-heritage-beige py-2.5 px-4 flex justify-between items-center shrink-0 z-30 shadow-lg">
                    {[
                      { id: 'home', label: TRANSLATIONS[language].home, icon: HomeIcon },
                      { id: 'products', label: TRANSLATIONS[language].products, icon: Package },
                      { id: 'add_dummy', label: 'Create', icon: Plus, primary: true },
                      { id: 'buyers', label: TRANSLATIONS[language].buyers, icon: Users },
                      { id: 'profile', label: TRANSLATIONS[language].profile, icon: User }
                    ].map((tab) => {
                      const IconComponent = tab.icon;
                      
                      if (tab.primary) {
                        return (
                          <button
                            key={tab.id}
                            onClick={() => {
                              setNewProduct({
                                image: null,
                                rawImage: null,
                                bgStyle: 'studio',
                                name: '',
                                nameTamil: '',
                                nameHindi: '',
                                description: '',
                                descriptionTamil: '',
                                descriptionHindi: '',
                                category: 'Handloom',
                                material: '',
                                craftType: '',
                                origin: '',
                                price: 0,
                                priceRange: '₹0 – ₹0',
                                materialCost: 0,
                                timeSpent: 0,
                                quantity: 1,
                                complexity: 'Medium',
                                tags: []
                              });
                              navigateTo('studio');
                            }}
                            className="bg-heritage-terracotta text-heritage-ivory p-3.5 rounded-full shadow-lg transform -translate-y-3 border-4 border-heritage-ivory hover:scale-105 transition"
                            title="Create new listing"
                          >
                            <IconComponent className="h-5 w-5" />
                          </button>
                        );
                      }

                      const isActive = appScreen === tab.id;
                      return (
                        <button
                          key={tab.id}
                          onClick={() => navigateTo(tab.id)}
                          className={`flex flex-col items-center space-y-0.5 text-center transition ${
                            isActive ? 'text-heritage-terracotta' : 'text-heritage-dark/40 hover:text-heritage-dark/60'
                          }`}
                        >
                          <IconComponent className="h-4.5 w-4.5" />
                          <span className="text-[8px] font-extrabold uppercase tracking-tight">{tab.label}</span>
                        </button>
                      );
                    })}
                  </nav>
                )}

                {/* Floating Interactive Assistant Widget */}
                {appScreen !== 'lang_select' && appScreen !== 'acc_select' && appScreen !== 'onboarding' && (
                  <div className="absolute bottom-16 right-4 z-40">
                    <button
                      onClick={() => {
                        setVoicePromptActive(!voicePromptActive);
                        setVoiceAssistantResponse('');
                      }}
                      className="bg-heritage-green text-heritage-ivory h-10 w-10 rounded-full flex items-center justify-center shadow-xl border border-heritage-beige hover:scale-105 transition animate-pulse"
                      title="Artisan AI voice helper"
                    >
                      <Sparkles className="h-5 w-5 text-heritage-saffron" />
                    </button>

                    {/* Chat dialog bubble overlay */}
                    {voicePromptActive && (
                      <div className="absolute bottom-12 right-0 bg-heritage-dark text-heritage-ivory p-4 rounded-2xl w-64 shadow-2xl border border-heritage-saffron space-y-3 z-50 text-left">
                        <div className="flex justify-between items-center border-b border-heritage-beige/10 pb-1.5">
                          <span className="text-[10px] font-black text-heritage-saffron flex items-center space-x-1">
                            <Sparkles className="h-3 w-3" />
                            <span>{TRANSLATIONS[language].ask_assistant}</span>
                          </span>
                          <button 
                            onClick={() => setVoicePromptActive(false)} 
                            className="text-[9px] hover:text-white"
                          >
                            Close
                          </button>
                        </div>

                        {voiceAssistantResponse ? (
                          <div className="space-y-2">
                            <p className="text-[10px] text-heritage-beige leading-relaxed font-semibold">
                              {voiceAssistantResponse}
                            </p>
                            <button
                              onClick={() => speakText(voiceAssistantResponse, language)}
                              className="bg-heritage-green text-white text-[9px] px-2 py-1 rounded"
                            >
                              🔊 Play Audio
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <span className="text-[9px] text-heritage-beige/60 block leading-snug">{TRANSLATIONS[language].assistant_greet}</span>
                            
                            <div className="grid grid-cols-1 gap-1">
                              {[
                                { key: "what price should i keep", label: language === 'tamil' ? "விலை பரிந்துரை?" : "मूल्य क्या रखें?" },
                                { key: "how do i sell this", label: language === 'tamil' ? "விற்பனை செய்வது எப்படி?" : "कैसे बेचें?" },
                                { key: "show my products", label: language === 'tamil' ? "எனது பொருட்கள்?" : "मेरे उत्पाद?" },
                                { key: "who might buy this", label: language === 'tamil' ? "கொள்முதல் செய்பவர்கள் யார்?" : "खरीदार कौन हैं?" }
                              ].map(q => (
                                <button
                                  key={q.key}
                                  onClick={() => triggerAssistantResponse(q.key)}
                                  className="w-full text-left bg-white/10 hover:bg-white/15 p-1.5 rounded text-[9px] text-heritage-ivory truncate font-semibold"
                                >
                                  🎙️ {q.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

              </div>
            </div>

          </div>

        </div>
      )}
      
      {/* Footer copyright presentation details */}
      <footer className="bg-heritage-dark text-heritage-beige text-center py-6 border-t border-heritage-beige/10 mt-auto z-10 text-xs">
        <p>© 2026 ArtisanAI. All Rights Reserved. Built as a digital accessibility layer prototype for rural artisans.</p>
        <p className="text-[10px] text-heritage-beige/55 mt-1 font-semibold">Hackathon Entry - Problem Statement 26090: Crafts Marketplace Bridge</p>
      </footer>

    </div>
  );
}
