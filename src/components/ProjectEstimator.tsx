import React, { useState } from 'react';
import { 
  Zap, 
  Clock, 
  DollarSign, 
  Brain,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Calculator
} from 'lucide-react';

export const ProjectEstimator: React.FC = () => {
  const [formData, setFormData] = useState({
    projectType: '',
    complexity: '',
    features: [] as string[],
    technology: '',
    experience: '',
    deadline: ''
  });
  const [estimation, setEstimation] = useState<any>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const projectTypes = [
    'Mobile App (Flutter)',
    'Web Application',
    'REST API Backend',
    'Machine Learning Model',
    'Database Design',
    'UI/UX Design'
  ];

  const complexityLevels = [
    { value: 'simple', label: 'Simple', multiplier: 1 },
    { value: 'moderate', label: 'Moderate', multiplier: 1.5 },
    { value: 'complex', label: 'Complex', multiplier: 2.2 },
    { value: 'enterprise', label: 'Enterprise', multiplier: 3 }
  ];

  const availableFeatures = [
    'User Authentication',
    'Payment Integration',
    'Real-time Features',
    'Push Notifications',
    'Admin Dashboard',
    'Analytics',
    'File Upload',
    'Search Functionality',
    'Multi-language Support',
    'Third-party Integrations'
  ];

  const handleFeatureToggle = (feature: string) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature]
    }));
  };

  const calculateEstimation = () => {
    setIsCalculating(true);
    
    // Simulate AI calculation
    setTimeout(() => {
      const baseHours = {
        'Mobile App (Flutter)': 120,
        'Web Application': 80,
        'REST API Backend': 60,
        'Machine Learning Model': 100,
        'Database Design': 40,
        'UI/UX Design': 50
      }[formData.projectType] || 80;

      const complexityMultiplier = complexityLevels.find(
        c => c.value === formData.complexity
      )?.multiplier || 1;

      const featureHours = formData.features.length * 15;
      const totalHours = Math.round((baseHours + featureHours) * complexityMultiplier);
      
      const experienceMultiplier = {
        'junior': 1.3,
        'mid': 1,
        'senior': 0.8,
        'expert': 0.6
      }[formData.experience] || 1;

      const adjustedHours = Math.round(totalHours * experienceMultiplier);
      const marketRate = 75; // Average rate per hour
      const estimatedCost = adjustedHours * marketRate;

      setEstimation({
        hours: adjustedHours,
        cost: estimatedCost,
        timeline: Math.ceil(adjustedHours / 40), // weeks
        confidence: 85 + Math.random() * 10,
        breakdown: {
          development: Math.round(adjustedHours * 0.7),
          testing: Math.round(adjustedHours * 0.2),
          deployment: Math.round(adjustedHours * 0.1)
        }
      });

      setIsCalculating(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-6 text-white">
        <div className="flex items-center space-x-3">
          <Brain className="h-8 w-8" />
          <div>
            <h1 className="text-2xl font-bold">AI Project Estimator</h1>
            <p className="text-purple-100">Get accurate time and cost estimates powered by ML</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Project Details</h2>
          
          <div className="space-y-6">
            {/* Project Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project Type
              </label>
              <select
                value={formData.projectType}
                onChange={(e) => setFormData(prev => ({ ...prev, projectType: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select project type</option>
                {projectTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Complexity */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Complexity Level
              </label>
              <div className="grid grid-cols-2 gap-3">
                {complexityLevels.map(level => (
                  <button
                    key={level.value}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, complexity: level.value }))}
                    className={`p-3 text-sm font-medium rounded-lg border transition-all ${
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

            {/* Features */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Required Features
              </label>
              <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto">
                {availableFeatures.map(feature => (
                  <label key={feature} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded">
                    <input
                      type="checkbox"
                      checked={formData.features.includes(feature)}
                      onChange={() => handleFeatureToggle(feature)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Experience Level */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Experience Level
              </label>
              <select
                value={formData.experience}
                onChange={(e) => setFormData(prev => ({ ...prev, experience: e.target.value }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select experience level</option>
                <option value="junior">Junior (0-2 years)</option>
                <option value="mid">Mid-level (2-5 years)</option>
                <option value="senior">Senior (5+ years)</option>
                <option value="expert">Expert (10+ years)</option>
              </select>
            </div>

            <button
              onClick={calculateEstimation}
              disabled={!formData.projectType || !formData.complexity || !formData.experience || isCalculating}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isCalculating ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Calculating...</span>
                </>
              ) : (
                <>
                  <Calculator className="h-5 w-5" />
                  <span>Get AI Estimation</span>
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
                <h2 className="text-xl font-semibold text-gray-900">Estimation Results</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-blue-600" />
                    <span className="text-sm font-medium text-blue-800">Time Required</span>
                  </div>
                  <p className="text-2xl font-bold text-blue-900 mt-1">{estimation.hours} hours</p>
                  <p className="text-sm text-blue-700">{estimation.timeline} weeks</p>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <DollarSign className="h-5 w-5 text-green-600" />
                    <span className="text-sm font-medium text-green-800">Estimated Cost</span>
                  </div>
                  <p className="text-2xl font-bold text-green-900 mt-1">${estimation.cost.toLocaleString()}</p>
                  <p className="text-sm text-green-700">At $75/hour avg.</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Confidence Level</span>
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
                <h3 className="font-medium text-gray-900">Time Breakdown</h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Development</span>
                    <span className="text-sm font-medium text-gray-900">{estimation.breakdown.development}h</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Testing & QA</span>
                    <span className="text-sm font-medium text-gray-900">{estimation.breakdown.testing}h</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Deployment</span>
                    <span className="text-sm font-medium text-gray-900">{estimation.breakdown.deployment}h</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Market Insights */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <TrendingUp className="h-6 w-6 text-purple-600" />
              <h2 className="text-xl font-semibold text-gray-900">Market Insights</h2>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                <AlertCircle className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm font-medium text-blue-900">Flutter Development</p>
                  <p className="text-xs text-blue-700">High demand - Average rate $70-100/hr</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <p className="text-sm font-medium text-green-900">ML Integration</p>
                  <p className="text-xs text-green-700">Premium skill - Can charge 30% more</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};