import React, { useState } from 'react';
import { 
  Smartphone, 
  Code, 
  Github, 
  ExternalLink,
  Star,
  Calendar,
  Users,
  Download,
  Play,
  Award,
  TrendingUp,
  Clock,
  DollarSign
} from 'lucide-react';

interface FlutterProject {
  id: string;
  name: string;
  description: string;
  category: string;
  platforms: string[];
  technologies: string[];
  duration: string;
  budget: string;
  status: 'completed' | 'in-progress' | 'maintenance';
  rating: number;
  downloads?: string;
  githubUrl?: string;
  liveUrl?: string;
  screenshots: string[];
  features: string[];
  client: string;
}

export const FlutterPortfolio: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState<FlutterProject | null>(null);

  const projects: FlutterProject[] = [
    {
      id: '1',
      name: 'FinTech Mobile Banking',
      description: 'Secure mobile banking app with biometric authentication, real-time transactions, and ML-powered fraud detection.',
      category: 'fintech',
      platforms: ['iOS', 'Android'],
      technologies: ['Flutter', 'Firebase', 'Python Django', 'TensorFlow', 'PostgreSQL'],
      duration: '4 months',
      budget: '$45,000',
      status: 'completed',
      rating: 5,
      downloads: '50K+',
      githubUrl: 'https://github.com/example/fintech-app',
      liveUrl: 'https://play.google.com/store/apps/details?id=com.example.fintech',
      screenshots: [
        'https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=300&h=600&dpr=2',
        'https://images.pexels.com/photos/4386370/pexels-photo-4386370.jpeg?auto=compress&cs=tinysrgb&w=300&h=600&dpr=2'
      ],
      features: [
        'Biometric Authentication',
        'Real-time Transactions',
        'ML Fraud Detection',
        'Push Notifications',
        'Offline Mode',
        'Multi-language Support'
      ],
      client: 'SecureBank Ltd.'
    },
    {
      id: '2',
      name: 'E-commerce Marketplace',
      description: 'Multi-vendor marketplace with AR product preview, AI recommendations, and integrated payment solutions.',
      category: 'ecommerce',
      platforms: ['iOS', 'Android', 'Web'],
      technologies: ['Flutter', 'Firebase', 'Stripe', 'ARCore', 'Python FastAPI'],
      duration: '6 months',
      budget: '$65,000',
      status: 'completed',
      rating: 5,
      downloads: '100K+',
      screenshots: [
        'https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=300&h=600&dpr=2',
        'https://images.pexels.com/photos/4386370/pexels-photo-4386370.jpeg?auto=compress&cs=tinysrgb&w=300&h=600&dpr=2'
      ],
      features: [
        'AR Product Preview',
        'AI Recommendations',
        'Multi-vendor Support',
        'Payment Integration',
        'Real-time Chat',
        'Order Tracking'
      ],
      client: 'ShopSmart Inc.'
    },
    {
      id: '3',
      name: 'Healthcare Telemedicine',
      description: 'HIPAA-compliant telemedicine platform with video consultations, prescription management, and health tracking.',
      category: 'healthcare',
      platforms: ['iOS', 'Android'],
      technologies: ['Flutter', 'WebRTC', 'Firebase', 'Python Django', 'PostgreSQL'],
      duration: '5 months',
      budget: '$55,000',
      status: 'in-progress',
      rating: 4,
      screenshots: [
        'https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=300&h=600&dpr=2'
      ],
      features: [
        'Video Consultations',
        'Prescription Management',
        'Health Data Tracking',
        'Appointment Scheduling',
        'Secure Messaging',
        'Integration with Wearables'
      ],
      client: 'MedCare Solutions'
    },
    {
      id: '4',
      name: 'Social Media Platform',
      description: 'Next-gen social platform with AI content moderation, live streaming, and blockchain-based rewards.',
      category: 'social',
      platforms: ['iOS', 'Android', 'Web'],
      technologies: ['Flutter', 'Firebase', 'WebRTC', 'TensorFlow', 'Blockchain'],
      duration: '8 months',
      budget: '$85,000',
      status: 'completed',
      rating: 5,
      downloads: '250K+',
      screenshots: [
        'https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=300&h=600&dpr=2',
        'https://images.pexels.com/photos/4386370/pexels-photo-4386370.jpeg?auto=compress&cs=tinysrgb&w=300&h=600&dpr=2'
      ],
      features: [
        'AI Content Moderation',
        'Live Streaming',
        'Blockchain Rewards',
        'Real-time Messaging',
        'Story Features',
        'Advanced Analytics'
      ],
      client: 'NextGen Social'
    }
  ];

  const categories = [
    { id: 'all', label: 'All Projects', count: projects.length },
    { id: 'fintech', label: 'FinTech', count: projects.filter(p => p.category === 'fintech').length },
    { id: 'ecommerce', label: 'E-commerce', count: projects.filter(p => p.category === 'ecommerce').length },
    { id: 'healthcare', label: 'Healthcare', count: projects.filter(p => p.category === 'healthcare').length },
    { id: 'social', label: 'Social Media', count: projects.filter(p => p.category === 'social').length }
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'maintenance':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const totalRevenue = projects.reduce((sum, project) => {
    return sum + parseInt(project.budget.replace(/[$,]/g, ''));
  }, 0);

  const completedProjects = projects.filter(p => p.status === 'completed').length;
  const avgRating = projects.reduce((sum, p) => sum + p.rating, 0) / projects.length;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-3">
              <Smartphone className="h-8 w-8" />
              <div>
                <h1 className="text-2xl font-bold">Flutter Portfolio</h1>
                <p className="text-blue-100">Showcase of mobile app development expertise</p>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{projects.length}</div>
            <div className="text-blue-100 text-sm">Flutter Projects</div>
          </div>
        </div>
      </div>

      {/* Portfolio Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-green-50 rounded-lg">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
            <TrendingUp className="h-5 w-5 text-green-600" />
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-gray-900">${totalRevenue.toLocaleString()}</h3>
            <p className="text-gray-600 text-sm mt-1">Total Revenue</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-blue-50 rounded-lg">
              <Smartphone className="h-6 w-6 text-blue-600" />
            </div>
            <Award className="h-5 w-5 text-blue-600" />
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-gray-900">{completedProjects}</h3>
            <p className="text-gray-600 text-sm mt-1">Completed Apps</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-yellow-50 rounded-lg">
              <Star className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < Math.floor(avgRating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-gray-900">{avgRating.toFixed(1)}</h3>
            <p className="text-gray-600 text-sm mt-1">Average Rating</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="p-3 bg-purple-50 rounded-lg">
              <Download className="h-6 w-6 text-purple-600" />
            </div>
            <Clock className="h-5 w-5 text-purple-600" />
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-gray-900">400K+</h3>
            <p className="text-gray-600 text-sm mt-1">Total Downloads</p>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Project Categories</h2>
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === category.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.label} ({category.count})
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div 
            key={project.id}
            className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all cursor-pointer"
            onClick={() => setSelectedProject(project)}
          >
            <div className="relative">
              <img
                src={project.screenshots[0]}
                alt={project.name}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-4 right-4">
                <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(project.status)}`}>
                  {project.status}
                </span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-3 w-3 ${
                        i < project.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>
              
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>
              
              <div className="flex flex-wrap gap-1 mb-4">
                {project.platforms.map((platform) => (
                  <span key={platform} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                    {platform}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center justify-between text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{project.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <DollarSign className="h-4 w-4" />
                  <span>{project.budget}</span>
                </div>
              </div>
              
              {project.downloads && (
                <div className="flex items-center space-x-1 mt-2 text-sm text-gray-600">
                  <Download className="h-4 w-4" />
                  <span>{project.downloads} downloads</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">{selectedProject.name}</h2>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <img
                    src={selectedProject.screenshots[0]}
                    alt={selectedProject.name}
                    className="w-full h-64 object-cover rounded-lg mb-4"
                  />
                  
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                      <p className="text-gray-600">{selectedProject.description}</p>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Key Features</h3>
                      <div className="grid grid-cols-1 gap-2">
                        {selectedProject.features.map((feature, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                            <span className="text-sm text-gray-700">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600">Duration</div>
                      <div className="text-lg font-semibold text-gray-900">{selectedProject.duration}</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600">Budget</div>
                      <div className="text-lg font-semibold text-gray-900">{selectedProject.budget}</div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Technology Stack</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <span key={tech} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Platforms</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.platforms.map((platform) => (
                        <span key={platform} className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                          {platform}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Client</h3>
                    <p className="text-gray-700">{selectedProject.client}</p>
                  </div>
                  
                  <div className="flex space-x-3 pt-4">
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                      >
                        <Github className="h-4 w-4" />
                        <span>View Code</span>
                      </a>
                    )}
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>View Live</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};