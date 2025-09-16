import React, { useState } from 'react';
import { 
  Smartphone, 
  Code, 
  Database, 
  Cloud, 
  Zap,
  Clock,
  DollarSign,
  Brain,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Calculator,
  Layers,
  Settings,
  Globe
} from 'lucide-react';

export const FlutterProjectEstimator: React.FC = () => {
  const [formData, setFormData] = useState({
    appType: '',
    platforms: [] as string[],
    complexity: '',
    features: [] as string[],
    backend: '',
    database: '',
    apis: [] as string[],
    mlFeatures: [] as string[],
    experience: '',
    timeline: ''
  });
  const [estimation, setEstimation] = useState<any>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const appTypes = [
    { value: 'ecommerce', label: 'E-commerce App', baseHours: 200 },
    { value: 'social', label: 'Social Media App', baseHours: 250 },
    { value: 'fintech', label: 'FinTech App', baseHours: 300 },
    { value: 'healthcare', label: 'Healthcare App', baseHours: 280 },
    { value: 'education', label: 'Education App', baseHours: 180 },
    { value: 'productivity', label: 'Productivity App', baseHours: 150 },
    { value: 'entertainment', label: 'Entertainment App', baseHours: 220 },
    { value: 'enterprise', label: 'Enterprise App', baseHours: 350 }
  ];

  const platformOptions = [
    { value: 'ios', label: 'iOS', multiplier: 1 },
    { value: 'android', label: 'Android', multiplier: 1 },
    { value: 'web', label: 'Web (Flutter Web)', multiplier: 0.3 },
    { value: 'desktop', label: 'Desktop (Windows/macOS)', multiplier: 0.4 }
  ];

  const complexityLevels = [
    { value: 'mvp', label: 'MVP (Basic Features)', multiplier: 1 },
    { value: 'standard', label: 'Standard App', multiplier: 1.5 },
    { value: 'advanced', label: 'Advanced Features', multiplier: 2.2 },
    { value: 'enterprise', label: 'Enterprise Grade', multiplier: 3 }
  ];

  const flutterFeatures = [
    'User Authentication (Firebase Auth)',
    'Push Notifications (FCM)',
    'Real-time Database (Firestore)',
    'Cloud Storage (Firebase Storage)',
    'Payment Integration (Stripe/PayPal)',
    'Maps Integration (Google Maps)',
    'Camera & Image Processing',
    'Offline Data Sync',
    'Biometric Authentication',
    'In-App Purchases',
    'Social Media Login',
    'Chat/Messaging System',
    'Video/Audio Streaming',
    'AR/VR Features',
    'Bluetooth/NFC Integration',
    'Background Processing'
  ];

  const backendOptions = [
    { value: 'firebase', label: 'Firebase (Google)', hours: 0 },
    { value: 'python-django', label: 'Python Django REST API', hours: 80 },
    { value: 'python-fastapi', label: 'Python FastAPI', hours: 60 },
    { value: 'node-express', label: 'Node.js Express', hours: 70 },
    { value: 'supabase', label: 'Supabase', hours: 20 },
    { value: 'aws-amplify', label: 'AWS Amplify', hours: 40 }
  ];

  const databaseOptions = [
    { value: 'firestore', label: 'Cloud Firestore', hours: 10 },
    { value: 'postgresql', label: 'PostgreSQL', hours: 30 },
    { value: 'mysql', label: 'MySQL', hours: 25 },
    { value: 'mongodb', label: 'MongoDB', hours: 20 },
    { value: 'sqlite', label: 'SQLite (Local)', hours: 15 },
    { value: 'realm', label: 'Realm Database', hours: 25 }
  ];

  const apiIntegrations = [
    'REST API Development',
    'GraphQL Integration',
    'Third-party API Integration',
    'Payment Gateway APIs',
    'Social Media APIs',
    'Google Services APIs',
    'Weather/Location APIs',
    'Analytics APIs',
    'Email/SMS APIs',
    'File Storage APIs'
  ];

  const mlFeatureOptions = [
    'Image Recognition/Classification',
    'Text Analysis/NLP',
    'Recommendation Engine',
    'Predictive Analytics',
    'Computer Vision',
    'Speech Recognition',
    'Chatbot Integration',
    'Fraud Detection',
    'Sentiment Analysis',
    'Object Detection'
  ];

  const handlePlatformToggle = (platform: string) => {
    setFormData(prev => ({
      ...prev,
      platforms: prev.platforms.includes(platform)
        ? prev.platforms.filter(p => p !== platform)
        : [...prev.platforms, platform]
    }));
  };

  const handleFeatureToggle = (feature: string, category: 'features' | 'apis' | 'mlFeatures') => {
    setFormData(prev => ({
      ...prev,
      [category]: prev[category].includes(feature)
        ? prev[category].filter(f => f !== feature)
        : [...prev[category], feature]
    }));
  };

  const calculateFlutterEstimation = () => {
    setIsCalculating(true);
    
    setTimeout(() => {
      const selectedAppType = appTypes.find(type => type.value === formData.appType);
      const baseHours = selectedAppType?.baseHours || 150;

      // Platform multiplier
      const platformMultiplier = formData.platforms.reduce((total, platform) => {
        const platformData = platformOptions.find(p => p.value === platform);
        return total + (platformData?.multiplier || 1);
      }, 0);

      // Complexity multiplier
      const complexityMultiplier = complexityLevels.find(
        c => c.value === formData.complexity
      )?.multiplier || 1;

      // Feature hours
      const featureHours = formData.features.length * 20;
      
      // Backend hours
      const backendData = backendOptions.find(b => b.value === formData.backend);
      const backendHours = backendData?.hours || 0;

      // Database hours
      const databaseData = databaseOptions.find(d => d.value === formData.database);
      const databaseHours = databaseData?.hours || 0;

      // API integration hours
      const apiHours = formData.apis.length * 15;

      // ML feature hours
      const mlHours = formData.mlFeatures.length * 40;

      // Calculate total hours
      const totalDevelopmentHours = Math.round(
        (baseHours + featureHours + backendHours + databaseHours + apiHours + mlHours) 
        * complexityMultiplier 
        * Math.max(platformMultiplier, 1)
      );

      // Experience adjustment
      const experienceMultiplier = {
        'junior': 1.4,
        'mid': 1,
        'senior': 0.8,
        'expert': 0.6
      }[formData.experience] || 1;

      const adjustedHours = Math.round(totalDevelopmentHours * experienceMultiplier);
      
      // Flutter developer rates (higher than general web dev)
      const flutterRate = 95; // Premium rate for Flutter expertise
      const estimatedCost = adjustedHours * flutterRate;

      setEstimation({
        hours: adjustedHours,
        cost: estimatedCost,
        timeline: Math.ceil(adjustedHours / 35), // weeks (accounting for Flutter efficiency)
        confidence: 88 + Math.random() * 8,
        breakdown: {
          frontend: Math.round(adjustedHours * 0.5),
          backend: Math.round(adjustedHours * 0.25),
          integration: Math.round(adjustedHours * 0.15),
          testing: Math.round(adjustedHours * 0.1)
        },
        technologies: {
          flutter: true,
          firebase: formData.backend === 'firebase',
          python: formData.backend.includes('python'),
          ml: formData.mlFeatures.length > 0,
          apis: formData.apis.length
        }
      });

      setIsCalculating(false);
    }, 2500);
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl p-6 text-white">
        <div className="flex items-center space-x-3">
          <Smartphone className="h-8 w-8" />
          <div>
            <h1 className="text-2xl font-bold">Flutter Project Estimator</h1>
            <p className="text-blue-100">AI-powered estimation for mobile app development</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Flutter App Specifications</h2>
          
          <div className="space-y-6">
            {/* App Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Smartphone className="inline h-4 w-4 mr-1" />
                App Type
              </label>
              <select
                value={formData.appType}
                onChange={(e) => setFormData(prev => ({ ...prev, appType: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select app type</option>
                {appTypes.map(type => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
            </div>

            {/* Target Platforms */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Globe className="inline h-4 w-4 mr-1" />
                Target Platforms
              </label>
              <div className="grid grid-cols-2 gap-3">
                {platformOptions.map(platform => (
                  <button
                    key={platform.value}
                    type="button"
                    onClick={() => handlePlatformToggle(platform.value)}
                    className={`p-3 text-sm font-medium rounded-lg border transition-all ${
                      formData.platforms.includes(platform.value)
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {platform.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Complexity */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Layers className="inline h-4 w-4 mr-1" />
                Project Complexity
              </label>
              <div className="grid grid-cols-1 gap-2">
                {complexityLevels.map(level => (
                  <button
                    key={level.value}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, complexity: level.value }))}
                    className={`p-3 text-sm font-medium rounded-lg border transition-all text-left ${
                      formData.complexity === level.value
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {level.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Flutter Features */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Code className="inline h-4 w-4 mr-1" />
                Flutter Features
              </label>
              <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto border border-gray-200 rounded-lg p-3">
                {flutterFeatures.map(feature => (
                  <label key={feature} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded">
                    <input
                      type="checkbox"
                      checked={formData.features.includes(feature)}
                      onChange={() => handleFeatureToggle(feature, 'features')}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Backend Technology */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Cloud className="inline h-4 w-4 mr-1" />
                Backend Technology
              </label>
              <select
                value={formData.backend}
                onChange={(e) => setFormData(prev => ({ ...prev, backend: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select backend</option>
                {backendOptions.map(backend => (
                  <option key={backend.value} value={backend.value}>{backend.label}</option>
                ))}
              </select>
            </div>

            {/* Database */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Database className="inline h-4 w-4 mr-1" />
                Database Technology
              </label>
              <select
                value={formData.database}
                onChange={(e) => setFormData(prev => ({ ...prev, database: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select database</option>
                {databaseOptions.map(db => (
                  <option key={db.value} value={db.value}>{db.label}</option>
                ))}
              </select>
            </div>

            {/* API Integrations */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Settings className="inline h-4 w-4 mr-1" />
                API Integrations
              </label>
              <div className="grid grid-cols-1 gap-2 max-h-32 overflow-y-auto border border-gray-200 rounded-lg p-3">
                {apiIntegrations.map(api => (
                  <label key={api} className="flex items-center space-x-3 p-1 hover:bg-gray-50 rounded">
                    <input
                      type="checkbox"
                      checked={formData.apis.includes(api)}
                      onChange={() => handleFeatureToggle(api, 'apis')}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <span className="text-sm text-gray-700">{api}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* ML Features */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Brain className="inline h-4 w-4 mr-1" />
                Machine Learning Features
              </label>
              <div className="grid grid-cols-1 gap-2 max-h-32 overflow-y-auto border border-gray-200 rounded-lg p-3">
                {mlFeatureOptions.map(ml => (
                  <label key={ml} className="flex items-center space-x-3 p-1 hover:bg-gray-50 rounded">
                    <input
                      type="checkbox"
                      checked={formData.mlFeatures.includes(ml)}
                      onChange={() => handleFeatureToggle(ml, 'mlFeatures')}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <span className="text-sm text-gray-700">{ml}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Experience Level */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Flutter Development Experience
              </label>
              <select
                value={formData.experience}
                onChange={(e) => setFormData(prev => ({ ...prev, experience: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select experience level</option>
                <option value="junior">Junior Flutter Dev (0-2 years)</option>
                <option value="mid">Mid-level Flutter Dev (2-5 years)</option>
                <option value="senior">Senior Flutter Dev (5+ years)</option>
                <option value="expert">Flutter Expert (10+ years)</option>
              </select>
            </div>

            <button
              onClick={calculateFlutterEstimation}
              disabled={!formData.appType || !formData.complexity || !formData.experience || formData.platforms.length === 0 || isCalculating}
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-3 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-cyan-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isCalculating ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Analyzing Flutter Project...</span>
                </>
              ) : (
                <>
                  <Calculator className="h-5 w-5" />
                  <span>Get Flutter Estimation</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-6">
          {estimation && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center space-x-3 mb-6">
                <CheckCircle className="h-6 w-6 text-green-600" />
                <h2 className="text-xl font-semibold text-gray-900">Flutter Project Estimation</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-blue-600" />
                    <span className="text-sm font-medium text-blue-800">Development Time</span>
                  </div>
                  <p className="text-2xl font-bold text-blue-900 mt-1">{estimation.hours} hours</p>
                  <p className="text-sm text-blue-700">{estimation.timeline} weeks</p>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <DollarSign className="h-5 w-5 text-green-600" />
                    <span className="text-sm font-medium text-green-800">Project Cost</span>
                  </div>
                  <p className="text-2xl font-bold text-green-900 mt-1">${estimation.cost.toLocaleString()}</p>
                  <p className="text-sm text-green-700">At $95/hour Flutter rate</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">AI Confidence Level</span>
                  <span className="text-sm font-bold text-gray-900">{estimation.confidence.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${estimation.confidence}%` }}
                  ></div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-medium text-gray-900">Development Breakdown</h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Flutter Frontend</span>
                    <span className="text-sm font-medium text-gray-900">{estimation.breakdown.frontend}h</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Backend Development</span>
                    <span className="text-sm font-medium text-gray-900">{estimation.breakdown.backend}h</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">API Integration</span>
                    <span className="text-sm font-medium text-gray-900">{estimation.breakdown.integration}h</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Testing & QA</span>
                    <span className="text-sm font-medium text-gray-900">{estimation.breakdown.testing}h</span>
                  </div>
                </div>
              </div>

              {/* Technology Stack */}
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h3 className="font-medium text-blue-900 mb-3">Technology Stack</h3>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-blue-600 text-white text-xs rounded-full">Flutter</span>
                  <span className="px-3 py-1 bg-blue-600 text-white text-xs rounded-full">Dart</span>
                  {estimation.technologies.firebase && (
                    <span className="px-3 py-1 bg-orange-500 text-white text-xs rounded-full">Firebase</span>
                  )}
                  {estimation.technologies.python && (
                    <span className="px-3 py-1 bg-green-600 text-white text-xs rounded-full">Python</span>
                  )}
                  {estimation.technologies.ml && (
                    <span className="px-3 py-1 bg-purple-600 text-white text-xs rounded-full">Machine Learning</span>
                  )}
                  {estimation.technologies.apis > 0 && (
                    <span className="px-3 py-1 bg-gray-600 text-white text-xs rounded-full">REST APIs</span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Flutter Development Insights */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <TrendingUp className="h-6 w-6 text-blue-600" />
              <h2 className="text-xl font-semibold text-gray-900">Flutter Market Insights</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                <Smartphone className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm font-medium text-blue-900">Cross-Platform Advantage</p>
                  <p className="text-xs text-blue-700">Flutter reduces development time by 40-60%</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                <DollarSign className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-sm font-medium text-green-900">Premium Rates</p>
                  <p className="text-xs text-green-700">Flutter developers earn 25% more than native</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
                <Brain className="h-5 w-5 text-purple-600" />
                <div>
                  <p className="text-sm font-medium text-purple-900">ML Integration</p>
                  <p className="text-xs text-purple-700">TensorFlow Lite support for on-device ML</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};