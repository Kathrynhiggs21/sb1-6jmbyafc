import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, Calendar, CheckCircle, FileText, Users, BookOpen, MessageSquare, User, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'DBT Skills Integration',
    description: 'Apply personalized DBT skill recommendations to your daily challenges.',
    path: '/wise-mind',
    image: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80'
  },
  {
    icon: CheckCircle,
    title: 'ERP & Exposure Therapy',
    description: 'Build hierarchies, track exposures, and monitor habituation over time.',
    path: '/erp',
    image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80'
  },
  {
    icon: BookOpen,
    title: 'Comprehensive Resources',
    description: 'Access our extensive library of therapy techniques and mental health knowledge.',
    path: '/reference',
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80'
  },
  {
    icon: FileText,
    title: 'Secure Document Sharing',
    description: 'Store and share therapy worksheets and resources in a private environment.',
    path: '/chat',
    image: 'https://images.unsplash.com/photo-1586282391129-76a6df230234?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80'
  },
  {
    icon: Calendar,
    title: 'Treatment Calendar',
    description: 'Manage your appointments, track session history, and complete homework assignments.',
    path: '/calendar',
    image: 'https://images.unsplash.com/photo-1606988985867-03d945f3f8f7?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80'
  },
  {
    icon: MessageSquare,
    title: 'Therapeutic Journaling',
    description: 'Document your journey with guided templates and reflection prompts.',
    path: '/journal',
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80'
  },
  {
    icon: CheckCircle,
    title: 'SMART Goal Setting',
    description: 'Create meaningful, trackable goals with AI-powered suggestions.',
    path: '/goals',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80'
  },
  {
    icon: Users,
    title: 'Group Connection',
    description: 'Engage with your support network in a secure, moderated environment.',
    path: '/community',
    image: 'https://images.unsplash.com/photo-1573497161161-c3e73707e25c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80'
  }
];

export function Features() {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-gray-900">A Comprehensive Treatment Platform</h2>
        <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
          Supporting your therapeutic journey with evidence-based tools and meaningful connection.
        </p>
      </div>
      
      <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <div 
            key={feature.title}
            className="group bg-white rounded-xl overflow-hidden feature-card-shadow cursor-pointer"
            onClick={() => navigate(feature.path)}
          >
            <div className="relative h-48 overflow-hidden">
              <img 
                src={feature.image} 
                alt={feature.title} 
                className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                </div>
              </div>
            </div>
            <div className="p-6">
              <p className="text-gray-600">{feature.description}</p>
              <div className="mt-4 flex items-center text-var(--primary-blue) font-medium">
                Explore Now <ArrowRight className="ml-2 h-4 w-4" />
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Added testimonial section */}
      <div className="mt-20 bg-blue-50 rounded-2xl p-10">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">What Our Members Say</h3>
          <blockquote className="text-xl text-gray-800 italic">
            "The tools and community support at theCenter have been instrumental in my recovery journey. 
            Having everything integrated in one place has made it so much easier to stay consistent with my therapy work."
          </blockquote>
          <div className="mt-6">
            <div className="mx-auto h-12 w-12 rounded-full overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1554151228-14d9def656e4?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80" 
                alt="Member" 
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-2 font-medium text-gray-900">Jessica R.</p>
            <p className="text-gray-600">Member since 2023</p>
          </div>
        </div>
      </div>
    </div>
  );
}