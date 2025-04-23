import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { AnxietyCenterLogo } from './logos/LogoSystem';
import { HomeCalendar } from './HomeCalendar';

export function Hero() {
  const navigate = useNavigate();
  const { session } = useAuth();

  // Sample events for the calendar
  const sampleEvents = [
    {
      id: '1',
      title: 'Group Therapy',
      date: new Date(new Date().setHours(14, 0, 0, 0)),
      type: 'group' as const
    },
    {
      id: '2',
      title: 'DBT Skills Session',
      date: new Date(new Date().setDate(new Date().getDate() + 2)),
      type: 'appointment' as const
    },
    {
      id: '3',
      title: 'Journal Entry Due',
      date: new Date(new Date().setDate(new Date().getDate() + 5)),
      type: 'deadline' as const
    }
  ];

  const handleGetStarted = () => {
    if (session.user) {
      navigate('/profile');
    } else {
      navigate('/signin');
    }
  };
  
  // Navigate to external website when logo is clicked
  const handleLogoClick = () => {
    window.open('https://theanxietycenter.com', '_blank');
  };

  // Handle date selection in calendar
  const handleDateSelect = (date: Date) => {
    if (session.user) {
      navigate('/calendar');
    } else {
      navigate('/signin');
    }
  };

  return (
    <div className="relative">
      {/* Hero Background Image */}
      <div 
        className="absolute inset-0 z-0" 
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1515121239676-1cc5cc8e945f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80)', 
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.8)'
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-10 hero-gradient"></div>
      
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="lg:max-w-2xl">
            <div className="mb-8 cursor-pointer" onClick={handleLogoClick}>
              <AnxietyCenterLogo size="large" variant="white" type="full" />
            </div>
            <h1 className="text-4xl font-bold text-white sm:text-5xl md:text-6xl leading-tight">
              Your Path to Mental Health & Wellbeing
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white opacity-90">
              A supportive environment for your therapy journey, with personalized tools for tracking progress, practicing skills, and connecting with your support group.
            </p>
            
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleGetStarted}
                className="px-8 py-4 bg-white text-var(--primary-blue) font-medium rounded-md shadow-lg hover:shadow-xl transition-all flex items-center justify-center text-lg"
              >
                Get Started
                <ChevronRight className="ml-2 h-5 w-5" />
              </button>
            </div>
          </div>
          
          {/* Calendar Widget on right side for larger screens */}
          <div className="mt-12 lg:mt-0 lg:ml-auto">
            <HomeCalendar 
              className="mx-auto lg:mx-0" 
              events={sampleEvents}
              onDateSelect={handleDateSelect}
            />
          </div>
        </div>
      </div>
    </div>
  );
}