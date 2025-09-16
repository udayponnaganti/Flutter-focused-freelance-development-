import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  DollarSign, 
  Clock,
  Users,
  Star,
  Calendar,
  Target,
  Award,
  Zap,
  ArrowUpRight,
  ArrowDownRight,
  Filter
} from 'lucide-react';

export const PremiumAnalytics: React.FC = () => {
  const [timeframe, setTimeframe] = useState('3months');
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  const revenueData = [
    { month: 'Sep', value: 12500, projects: 8 },
    { month: 'Oct', value: 15200, projects: 10 },
    { month: 'Nov', value: 18900, projects: 12 },
    { month: 'Dec', value: 22300, projects: 14 }
  ];

  const skillPerformance = [
    { skill: 'Flutter Development', revenue: 45000, hours: 580, rate: 78, projects: 12, growth: '+25%' },
    { skill: 'Machine Learning', revenue: 28000, hours: 220, rate: 127, projects: 6, growth: '+45%' },
    { skill: 'Python Backend', revenue: 22000, hours: 280, rate: 79, projects: 8, growth: '+18%' },
    { skill: 'React Frontend', revenue: 18000, hours: 245, rate: 73, projects: 9, growth: '+12%' },
    { skill: 'UI/UX Design', revenue: 15000, hours: 235, rate: 64, projects: 7, growth: '+8%' }
  ];

  const clientMetrics = [
    { name: 'TechStart Inc.', revenue: 25000, projects: 5, satisfaction: 5.0, retention: '100%' },
    { name: 'Creative Co.', revenue: 18000, projects: 3, satisfaction: 4.8, retention: '95%' },
    { name: 'DataFlow Ltd.', revenue: 15000, projects: 4, satisfaction: 4.9, retention: '98%' },
    { name: 'InnovateLab', revenue: 12000, projects: 2, satisfaction: 4.7, retention: '90%' }
  ];

  const timeMetrics = {
    totalHours: 1240,
    billableHours: 1160,
    efficiency: 94,
    avgProjectTime: 85,
    onTimeDelivery: 96
  };

  const insights = [
    {
      type: 'opportunity',
      title: 'Premium Skill Gap',
      description: 'ML projects have 60% higher margins but only 15% of your time',
      action: 'Focus more on ML work',
      impact: '+$15k potential'
    },
    {
      type: 'warning',
      title: 'Rate Optimization',
      description: 'Your React rate is 12% below market average',
      action: 'Increase rates to $85/hr',
      impact: '+$2.9k monthly'
    },
    {
      type: 'success',
      title: 'Client Retention',
      description: '94% client retention rate is excellent',
      action: 'Request testimonials',
      impact: 'Brand building'
    }
  ];

  const projectedEarnings = {
    conservative: 285000,
    realistic: 340000,
    optimistic: 425000
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-3">
              <BarChart3 className="h-8 w-8" />
              <div>
                <h1 className="text-2xl font-bold">Premium Analytics</h1>
                <p className="text-purple-100">Advanced insights & revenue optimization</p>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <select
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              className="bg-white bg-opacity-20 text-white border border-white border-opacity-30 rounded-lg px-3 py-2 text-sm"
            >
              <option value="1month">1 Month</option>
              <option value="3months">3 Months</option>
              <option value="6months">6 Months</option>
              <option value="1year">1 Year</option>
            </select>
            <Award className="h-6 w-6 text-yellow-300" />
          </div>
        </div>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-green-50 rounded-lg">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
            <div className="flex items-center text-green-600 text-sm font-medium">
              +22%
              <ArrowUpRight className="h-4 w-4 ml-1" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-gray-900">$68,900</h3>
            <p className="text-gray-600 text-sm mt-1">Total Revenue (3 months)</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-blue-50 rounded-lg">
              <Clock className="h-6 w-6 text-blue-600" />
            </div>
            <div className="flex items-center text-blue-600 text-sm font-medium">
              94%
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-gray-900">{timeMetrics.billableHours}</h3>
            <p className="text-gray-600 text-sm mt-1">Billable Hours</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-purple-50 rounded-lg">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <div className="flex items-center text-purple-600 text-sm font-medium">
              +8%
              <ArrowUpRight className="h-4 w-4 ml-1" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-gray-900">34</h3>
            <p className="text-gray-600 text-sm mt-1">Active Clients</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-orange-50 rounded-lg">
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
            <div className="flex items-center text-orange-600 text-sm font-medium">
              $82
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-gray-900">$82</h3>
            <p className="text-gray-600 text-sm mt-1">Average Hourly Rate</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Revenue Growth</h2>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setSelectedMetric('revenue')}
                className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                  selectedMetric === 'revenue'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Revenue
              </button>
              <button
                onClick={() => setSelectedMetric('projects')}
                className={`px-3 py-1 text-sm rounded-lg transition-colors ${
                  selectedMetric === 'projects'
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                Projects
              </button>
            </div>
          </div>

          {/* Simple Bar Chart */}
          <div className="space-y-4">
            {revenueData.map((data, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-12 text-sm font-medium text-gray-600">{data.month}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-700">
                      {selectedMetric === 'revenue' ? `$${data.value.toLocaleString()}` : `${data.projects} projects`}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-1000"
                      style={{
                        width: selectedMetric === 'revenue'
                          ? `${(data.value / Math.max(...revenueData.map(d => d.value))) * 100}%`
                          : `${(data.projects / Math.max(...revenueData.map(d => d.projects))) * 100}%`
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Projected Earnings */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Annual Projection</h2>
          <div className="space-y-4">
            <div className="p-4 bg-red-50 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-red-800">Conservative</span>
                <Target className="h-4 w-4 text-red-600" />
              </div>
              <div className="text-2xl font-bold text-red-900 mt-2">
                ${projectedEarnings.conservative.toLocaleString()}
              </div>
            </div>

            <div className="p-4 bg-yellow-50 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-yellow-800">Realistic</span>
                <TrendingUp className="h-4 w-4 text-yellow-600" />
              </div>
              <div className="text-2xl font-bold text-yellow-900 mt-2">
                ${projectedEarnings.realistic.toLocaleString()}
              </div>
            </div>

            <div className="p-4 bg-green-50 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-green-800">Optimistic</span>
                <Zap className="h-4 w-4 text-green-600" />
              </div>
              <div className="text-2xl font-bold text-green-900 mt-2">
                ${projectedEarnings.optimistic.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Skill Performance Analysis */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Skill Performance Analysis</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-gray-200">
                <th className="pb-3 text-sm font-medium text-gray-500">Skill</th>
                <th className="pb-3 text-sm font-medium text-gray-500">Revenue</th>
                <th className="pb-3 text-sm font-medium text-gray-500">Hours</th>
                <th className="pb-3 text-sm font-medium text-gray-500">Rate</th>
                <th className="pb-3 text-sm font-medium text-gray-500">Projects</th>
                <th className="pb-3 text-sm font-medium text-gray-500">Growth</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {skillPerformance.map((skill, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="py-4">
                    <div className="font-medium text-gray-900">{skill.skill}</div>
                  </td>
                  <td className="py-4">
                    <div className="text-lg font-semibold text-green-600">
                      ${skill.revenue.toLocaleString()}
                    </div>
                  </td>
                  <td className="py-4 text-gray-900">{skill.hours}h</td>
                  <td className="py-4">
                    <div className="text-gray-900 font-medium">${skill.rate}</div>
                  </td>
                  <td className="py-4 text-gray-900">{skill.projects}</td>
                  <td className="py-4">
                    <div className="flex items-center text-green-600">
                      <ArrowUpRight className="h-4 w-4 mr-1" />
                      {skill.growth}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Zap className="h-6 w-6 text-purple-600" />
          <h2 className="text-xl font-semibold text-gray-900">AI-Powered Insights</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {insights.map((insight, index) => (
            <div key={index} className={`p-6 rounded-xl border-2 ${
              insight.type === 'opportunity' 
                ? 'border-green-200 bg-green-50'
                : insight.type === 'warning'
                ? 'border-yellow-200 bg-yellow-50'
                : 'border-blue-200 bg-blue-50'
            }`}>
              <div className="flex items-center space-x-2 mb-3">
                {insight.type === 'opportunity' && <TrendingUp className="h-5 w-5 text-green-600" />}
                {insight.type === 'warning' && <AlertCircle className="h-5 w-5 text-yellow-600" />}
                {insight.type === 'success' && <Star className="h-5 w-5 text-blue-600" />}
                <h3 className={`font-semibold ${
                  insight.type === 'opportunity' ? 'text-green-900' :
                  insight.type === 'warning' ? 'text-yellow-900' : 'text-blue-900'
                }`}>
                  {insight.title}
                </h3>
              </div>
              <p className="text-sm text-gray-700 mb-3">{insight.description}</p>
              <div className="text-sm font-medium text-gray-900 mb-2">{insight.action}</div>
              <div className={`text-sm font-semibold ${
                insight.type === 'opportunity' ? 'text-green-700' :
                insight.type === 'warning' ? 'text-yellow-700' : 'text-blue-700'
              }`}>
                {insight.impact}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Client Analysis */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Top Client Analysis</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {clientMetrics.map((client, index) => (
            <div key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
              <h3 className="font-medium text-gray-900 mb-3">{client.name}</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Revenue:</span>
                  <span className="font-medium">${client.revenue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Projects:</span>
                  <span className="font-medium">{client.projects}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Rating:</span>
                  <div className="flex items-center">
                    <Star className="h-3 w-3 text-yellow-400 fill-current mr-1" />
                    <span className="font-medium">{client.satisfaction}</span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Retention:</span>
                  <span className="font-medium text-green-600">{client.retention}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};