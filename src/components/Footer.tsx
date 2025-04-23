import React from 'react';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube, ChevronRight, Shield, FileText, Heart, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AnxietyCenterLogo } from './logos/LogoSystem';

export function Footer() {
  const navigate = useNavigate();
  const currentYear = new Date().getFullYear();
  
  const quickLinks = [
    { name: 'About Us', path: '#' },
    { name: 'Our Approach', path: '#' },
    { name: 'Resources', path: '/reference' },
    { name: 'Community', path: '/community' },
    { name: 'Privacy Policy', path: '#' },
    { name: 'Terms of Service', path: '#' },
  ];
  
  const treatmentOptions = [
    { name: 'DBT Skills Therapy', path: '/wise-mind' },
    { name: 'Exposure Therapy', path: '/erp' },
    { name: 'Group Support', path: '/community' },
    { name: 'Individual Therapy', path: '/calendar' },
    { name: 'Intensive Outpatient', path: '/calendar' },
  ];

  // Navigate to external website when logo is clicked
  const handleLogoClick = () => {
    window.open('https://theanxietycenter.com', '_blank');
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <div className="flex items-center mb-4 cursor-pointer" onClick={handleLogoClick}>
              <AnxietyCenterLogo size="medium" variant="white" type="full" className="h-10" />
            </div>
            <p className="text-gray-400 mb-4">
              Providing evidence-based therapy and innovative digital tools to support your mental health journey.
            </p>
            <div className="space-y-2">
              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-gray-400 mt-0.5 mr-2 flex-shrink-0" />
                <span className="text-gray-300">475 Riverside Drive, Suite 1100<br />New York, NY 10115</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-gray-400 mr-2" />
                <span className="text-gray-300">(917) 727-3326</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-gray-400 mr-2" />
                <a href="mailto:info@theanxietycenter.com" className="text-gray-300 hover:text-white">info@theanxietycenter.com</a>
              </div>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map(link => (
                <li key={link.name}>
                  <button 
                    onClick={() => navigate(link.path)}
                    className="flex items-center text-gray-400 hover:text-white transition-colors"
                  >
                    <ChevronRight className="h-4 w-4 mr-1" />
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Treatment Options */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Treatment Options</h3>
            <ul className="space-y-3">
              {treatmentOptions.map(option => (
                <li key={option.name}>
                  <button 
                    onClick={() => navigate(option.path)}
                    className="flex items-center text-gray-400 hover:text-white transition-colors"
                  >
                    <ChevronRight className="h-4 w-4 mr-1" />
                    {option.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Legal & HIPAA Information */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Legal Information</h3>
            
            <div className="bg-gray-800 rounded-lg p-4 mb-4">
              <div className="flex items-start mb-3">
                <Shield className="h-5 w-5 text-blue-400 mt-1 mr-2 flex-shrink-0" />
                <div>
                  <p className="font-medium text-white">HIPAA Compliance</p>
                  <p className="text-sm text-gray-400 mt-1">
                    Your information is protected in accordance with HIPAA regulations. We maintain strict privacy and security measures.
                  </p>
                </div>
              </div>
              <a href="/privacy-policy" className="text-blue-400 text-sm flex items-center hover:text-blue-300">
                <FileText className="h-4 w-4 mr-1" />
                View our Privacy Policy
              </a>
            </div>
            
            <div className="text-sm text-gray-400">
              <p className="mb-2">
                <strong>Disclaimer:</strong> The content on this website is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment.
              </p>
              <p>
                In case of emergency, please call 911 or visit your nearest emergency room.
              </p>
              
              <div className="mt-4">
                <a 
                  href="https://www.hhs.gov/hipaa/index.html" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-blue-400 flex items-center hover:text-blue-300 mb-2"
                >
                  <ExternalLink className="h-4 w-4 mr-1" />
                  HHS HIPAA Information
                </a>
                <a 
                  href="/terms-of-service" 
                  className="text-blue-400 flex items-center hover:text-blue-300"
                >
                  <Heart className="h-4 w-4 mr-1" />
                  Patient Rights
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-10 pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 md:mb-0">
              © {currentYear} theCenter Support App. All rights reserved.
            </p>
            
            <div className="flex space-x-6">
              <a href="https://www.facebook.com/anxietycenter" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="https://www.twitter.com/anxietycenter" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="https://www.instagram.com/anxietycenter" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="https://www.youtube.com/anxietycenter" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                <Youtube className="h-6 w-6" />
              </a>
            </div>
          </div>
          
          <div className="mt-4 text-center text-xs text-gray-500">
            <p>
              Non-Discrimination Notice: The Anxiety Center complies with applicable Federal civil rights laws and does not discriminate on the basis of race, color, national origin, age, disability, or sex.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}