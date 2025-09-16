import React, { useState } from 'react';
import { 
  TrendingUp, 
  BarChart3, 
  DollarSign, 
  Users,
  Clock,
  Target,
  Award,
  Globe,
  ArrowUpRight,
  ArrowDownRight,
  Zap
} from 'lucide-react';

export const MarketAnalyzer: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState('flutter');

  const skillsData = {
    flutter: {
      name: 'Flutter Development',
      avgRate: 95,
      demand: 'High',
      trend: '+25%',
      projects: 4200,
      competition: 'Medium',
      growth: '+35%'
    },
    react: {
      name: 'React Development', 
      avgRate: 75,
      demand: 'Very High',
      trend: '+12%',
      projects: 5680,
      competition: 'High',
      growth: '+18%'
    },
    python: {
      name: 'Python Development',
      avgRate: 80,
      demand: 'High',
      trend: '+18%',
      projects: 4320,
      competition: 'High',
      growth: '+25%'
    },
    ml: {
      name: 'Machine Learning',
      avgRate: 120,
      demand: 'Very High',
      trend: '+35%',
      projects: 2150,
      competition: 'Low',
      growth: '+45%'
    },
    ui: {
      name: 'UI/UX Design',
      avgRate: 65,
      demand: 'High',
      trend: '+8%',
      projects: 4890,
      competition: 'High',
      growth: '+12%'
    }
  };

  const marketInsights = [
    {
      title: 'Premium Skills Trend',
      description: 'AI/ML skills command 40-60% higher rates',
      icon: Zap,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Mobile Development Surge',
      description: 'Flutter demand up 35% this quarter',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Remote Work Premium',
      description: 'International clients pay 25% more',
      icon: Globe,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Specialization Advantage',
      description: 'Niche experts earn 2x generalists',
      icon: Target,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const rateComparison = [
    { region: 'North America', rate: '$95', change: '+12%' },
    { region: 'Europe', rate: '$80', change: '+8%' },
    { region: 'Asia Pacific', rate: '$65', change: '+15%' },
    { region: 'Latin America', rate: '$45', change: '+20%' }
  ];

  const competitionLevels = [
    { skill: 'Machine Learning', level: 25, color: 'bg-green-500' },
    { skill: 'Flutter', level: 45, color: 'bg-yellow-500' },
    { skill: 'Python', level: 70, color: 'bg-orange-500' },
    { skill: 'React', level: 85, color: 'bg-red-500' },
    { skill: 'UI/UX', level: 90, color: 'bg-red-600' }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-xl p-6 text-white">
        <div className="flex items-center space-x-3">
          <BarChart3 className="h-8 w-8" />
          <div>
            <h1 className="text-2xl font-bold">Market Rate Analyzer</h1>
            <p className="text-green-100">AI-powered insights for optimal pricing</p>
          </div>
        </div>
      </div>

      {/* Skill Selector */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Analyze Your Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {Object.entries(skillsData).map(([key, skill]) => (
            <button
              key={key}
              onClick={() => setSelectedSkill(key)}
              className={`p-4 text-center rounded-lg border transition-all ${
                selectedSkill === key
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              <div className="font-medium text-sm">{skill.name}</div>
              <div className="text-xs text-gray-500 mt-1">${skill.avgRate}/hr</div>
            </button>
          ))}
        </div>
      </div>

      {/* Selected Skill Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Skill Details */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">
              {skillsData[selectedSkill as keyof typeof skillsData].name} Analysis
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">
                  ${skillsData[selectedSkill as keyof typeof skillsData].avgRate}
                </div>
                <div className="text-sm text-gray-600">Average Hourly Rate</div>
                <div className="flex items-center justify-center mt-1">
                  <ArrowUpRight className="h-4 w-4 text-green-500" />
                  <span className="text-green-600 text-sm font-medium">
                    {skillsData[selectedSkill as keyof typeof skillsData].trend}
                  </span>
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">
                  {skillsData[selectedSkill as keyof typeof skillsData].projects.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">Active Projects</div>
                <div className="mt-1">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    skillsData[selectedSkill as keyof typeof skillsData].demand === 'Very High'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {skillsData[selectedSkill as keyof typeof skillsData].demand} Demand
                  </span>
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">
                  {skillsData[selectedSkill as keyof typeof skillsData].growth}
                </div>
                <div className="text-sm text-gray-600">Growth Rate</div>
                <div className="mt-1">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    skillsData[selectedSkill as keyof typeof skillsData].competition === 'Low'
                      ? 'bg-green-100 text-green-800'
                      : skillsData[selectedSkill as keyof typeof skillsData].competition === 'Medium'
                      ? 'bg-yellow-100 text-yellow-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {skillsData[selectedSkill as keyof typeof skillsData].competition} Competition
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Regional Rates */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Regional Rate Comparison</h3>
            <div className="space-y-4">
              {rateComparison.map((region, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium text-gray-900">{region.region}</div>
                    <div className="text-2xl font-bold text-blue-600">{region.rate}</div>
                  </div>
                  <div className="flex items-center space-x-1 text-green-600">
                    <ArrowUpRight className="h-4 w-4" />
                    <span className="font-medium">{region.change}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Competition Analysis */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Competition Levels</h3>
            <div className="space-y-4">
              {competitionLevels.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700">{item.skill}</span>
                    <span className="text-sm text-gray-600">{item.level}% saturated</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${item.color} transition-all duration-1000`}
                      style={{ width: `${item.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Market Insights Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Market Insights</h3>
            <div className="space-y-4">
              {marketInsights.map((insight, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg ${insight.bgColor}`}>
                    <insight.icon className={`h-5 w-5 ${insight.color}`} />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 text-sm">{insight.title}</h4>
                    <p className="text-xs text-gray-600 mt-1">{insight.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Optimization Suggestions */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Recommendations</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-2">
                <Target className="h-4 w-4 text-blue-600 mt-0.5" />
                <p className="text-sm text-gray-700">Increase rates by 15% for ML projects</p>
              </div>
              <div className="flex items-start space-x-2">
                <Users className="h-4 w-4 text-green-600 mt-0.5" />
                <p className="text-sm text-gray-700">Target enterprise clients in fintech</p>
              </div>
              <div className="flex items-start space-x-2">
                <Award className="h-4 w-4 text-purple-600 mt-0.5" />
                <p className="text-sm text-gray-700">Add Firebase certification</p>
              </div>
            </div>
          </div>

          {/* Premium Analytics */}
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-100">
            <div className="flex items-center space-x-2 mb-3">
              <Award className="h-5 w-5 text-yellow-600" />
              <h3 className="font-semibold text-gray-900">Premium Analytics</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Unlock advanced market trends, competitor analysis, and pricing optimization.
            </p>
            <button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-2 px-4 rounded-lg hover:from-yellow-600 hover:to-orange-600 transition-all font-medium text-sm">
              Upgrade to Premium
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};