import React from 'react';
import { 
  Clock, 
  DollarSign, 
  Users, 
  TrendingUp, 
  Calendar,
  FileText,
  Smartphone,
  ArrowUpRight,
  BarChart3
} from 'lucide-react';

interface DashboardProps {
  onNavigate: (section: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const stats = [
    {
      title: "Active Projects",
      value: "12",
      change: "+23%",
      icon: Clock,
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      title: "Monthly Revenue",
      value: "$8,420",
      change: "+15%",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      title: "Active Clients",
      value: "28",
      change: "+8%",
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      title: "Time Efficiency",
      value: "94%",
      change: "+12%",
      icon: TrendingUp,
      color: "text-orange-600",
      bgColor: "bg-orange-50"
    }
  ];

  const recentProjects = [
    {
      name: "E-commerce Mobile App",
      client: "TechStart Inc.",
      progress: 75,
      deadline: "Dec 15",
      status: "On Track"
    },
    {
      name: "Brand Identity Design",
      client: "Creative Co.",
      progress: 45,
      deadline: "Dec 20",
      status: "In Progress"
    },
    {
      name: "React Dashboard",
      client: "DataFlow Ltd.",
      progress: 90,
      deadline: "Dec 10",
      status: "Almost Done"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">Welcome back, Sarah!</h1>
        <p className="text-blue-100">Here's your freelance business overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200">
            <div className="flex items-center justify-between">
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="flex items-center text-green-600 text-sm font-medium">
                {stat.change}
                <ArrowUpRight className="h-4 w-4 ml-1" />
              </div>
            </div>
            <div className="mt-4">
              <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
              <p className="text-gray-600 text-sm mt-1">{stat.title}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <button 
          onClick={() => onNavigate('projects')}
          className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 text-left group"
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
              <Smartphone className="h-5 w-5 text-blue-600" />
            </div>
            <span className="font-medium text-gray-900">Flutter Estimate</span>
          </div>
        </button>

        <button 
          onClick={() => onNavigate('clients')}
          className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 text-left group"
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-50 rounded-lg group-hover:bg-green-100 transition-colors">
              <Users className="h-5 w-5 text-green-600" />
            </div>
            <span className="font-medium text-gray-900">Manage Clients</span>
          </div>
        </button>

        <button 
          onClick={() => onNavigate('invoices')}
          className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 text-left group"
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-50 rounded-lg group-hover:bg-purple-100 transition-colors">
              <FileText className="h-5 w-5 text-purple-600" />
            </div>
            <span className="font-medium text-gray-900">Create Invoice</span>
          </div>
        </button>

        <button 
          onClick={() => onNavigate('analytics')}
          className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 text-left group"
        >
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-50 rounded-lg group-hover:bg-orange-100 transition-colors">
              <BarChart3 className="h-5 w-5 text-orange-600" />
            </div>
            <span className="font-medium text-gray-900">View Analytics</span>
          </div>
        </button>
      </div>

      {/* Recent Projects */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Recent Projects</h2>
            <button 
              onClick={() => onNavigate('projects')}
              className="text-blue-600 hover:text-blue-700 font-medium text-sm"
            >
              View All
            </button>
          </div>
        </div>
        <div className="divide-y divide-gray-100">
          {recentProjects.map((project, index) => (
            <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="font-medium text-gray-900">{project.name}</h3>
                  <p className="text-sm text-gray-600">{project.client}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{project.deadline}</span>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full mt-1 inline-block ${
                    project.status === 'On Track' 
                      ? 'bg-green-100 text-green-800'
                      : project.status === 'Almost Done'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {project.status}
                  </span>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
              <p className="text-sm text-gray-600 mt-2">{project.progress}% Complete</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};