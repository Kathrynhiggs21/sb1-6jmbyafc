import React, { useState } from 'react';
import { Target, BookOpen, PenTool, Calendar, Shield, CheckCircle, Heart, AlertCircle, ThumbsUp, Brain, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Journal } from './Journal/Journal';

const features = [
  {
    icon: Target,
    title: 'SMART Goals',
    description: 'Create and track specific, measurable, achievable, relevant, and time-bound goals',
    path: '/goals'
  },
  {
    icon: BookOpen,
    title: 'DBT Diary Cards',
    description: 'Log your daily emotions, behaviors, and skills practice',
    action: 'diary'
  },
  {
    icon: PenTool,
    title: 'Reflection Journal',
    description: 'Document your personal insights and progress',
    action: 'journal'
  },
  {
    icon: Shield,
    title: 'Privacy Controls',
    description: 'Customize what you share with your support network',
    action: 'privacy'
  }
];

// DBT skills categories
const dbtSkills = [
  {
    category: 'Mindfulness',
    icon: Brain,
    color: 'blue',
    skills: [
      { name: 'Observe', description: 'Pay attention on purpose, to the present moment' },
      { name: 'Describe', description: 'Put words on experience, put experiences into words' },
      { name: 'Participate', description: 'Enter wholly into activities, become one with what you\'re doing' }
    ]
  },
  {
    category: 'Distress Tolerance',
    icon: AlertCircle,
    color: 'purple',
    skills: [
      { name: 'TIPP', description: 'Temperature, Intense exercise, Paced breathing, Progressive relaxation' },
      { name: 'ACCEPTS', description: 'Activities, Contributing, Comparisons, Emotions, Pushing away, Thoughts, Sensations' },
      { name: 'Self-Soothe', description: 'Comfort yourself through your five senses' }
    ]
  },
  {
    category: 'Emotion Regulation',
    icon: Heart,
    color: 'red',
    skills: [
      { name: 'Check the Facts', description: 'Evaluate whether your emotional response fits the facts' },
      { name: 'Opposite Action', description: 'Act opposite to the current emotion\'s action urge' },
      { name: 'PLEASE', description: 'PhysicaL illness, Eating, Altering drugs, Sleep, Exercise' }
    ]
  },
  {
    category: 'Interpersonal Effectiveness',
    icon: ThumbsUp,
    color: 'green',
    skills: [
      { name: 'DEARMAN', description: 'Describe, Express, Assert, Reinforce, Mindful, Appear confident, Negotiate' },
      { name: 'GIVE', description: 'Gentle, Interested, Validate, Easy manner' },
      { name: 'FAST', description: 'Fair, Apologies (few), Stick to values, Truthful' }
    ]
  }
];

// Sample mood entries for the diary card
const moodEntries = [
  { day: 'Monday', mood: 'Calm', urges: 'Low', skills: ['Mindfulness', 'Self-soothe'] },
  { day: 'Tuesday', mood: 'Anxious', urges: 'Moderate', skills: ['TIPP', 'Distract'] },
  { day: 'Wednesday', mood: 'Sad', urges: 'High', skills: ['Opposite action', 'Radical acceptance'] },
];

export function WiseMindModule() {
  const navigate = useNavigate();
  const [activeFeature, setActiveFeature] = useState<string | null>(null);
  const [selectedSkillCategory, setSelectedSkillCategory] = useState<string>('Mindfulness');
  const [showSkillDetails, setShowSkillDetails] = useState<string | null>(null);
  const [journalEntry, setJournalEntry] = useState('');
  const [diaryDate, setDiaryDate] = useState(new Date().toISOString().split('T')[0]);

  const handleFeatureClick = (feature: typeof features[0]) => {
    if (feature.path) {
      navigate(feature.path);
    } else if (feature.action) {
      setActiveFeature(feature.action);
    }
  };

  return (
    <div className="bg-gradient-to-b from-blue-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">WiseMind Module</h2>
          <p className="mt-4 text-lg text-gray-600">
            Your personalized DBT skills companion for mindfulness, emotion regulation, 
            distress tolerance, and interpersonal effectiveness
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-12">
          {features.map((feature) => (
            <button
              key={feature.title}
              onClick={() => handleFeatureClick(feature)}
              className={`bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-all text-left w-full ${
                activeFeature === feature.action ? 'ring-2 ring-blue-500' : ''
              }`}
            >
              <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 text-blue-600 mx-auto mb-4">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 text-center mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-center">{feature.description}</p>
            </button>
          ))}
        </div>

        {/* Featured DBT Skill of the Day */}
        {!activeFeature && (
          <div className="bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg p-6 mb-12">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-blue-900">Featured Skill of the Day</h3>
              <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">Distress Tolerance</span>
            </div>
            <div className="md:flex items-center">
              <div className="flex-shrink-0 bg-white p-4 rounded-lg mb-4 md:mb-0 md:mr-6">
                <AlertCircle className="h-16 w-16 text-purple-500 mx-auto" />
              </div>
              <div>
                <h4 className="text-lg font-medium text-blue-900 mb-2">TIPP Skills for Crisis Moments</h4>
                <p className="text-blue-800 mb-4">
                  When emotions are overwhelming, these body-based interventions can help bring your 
                  physical arousal level down quickly.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div className="bg-white bg-opacity-75 p-3 rounded-lg">
                    <p className="font-medium text-blue-900">T - Temperature</p>
                    <p className="text-sm text-blue-800">Cold water on face</p>
                  </div>
                  <div className="bg-white bg-opacity-75 p-3 rounded-lg">
                    <p className="font-medium text-blue-900">I - Intense Exercise</p>
                    <p className="text-sm text-blue-800">Brief burst of energy</p>
                  </div>
                  <div className="bg-white bg-opacity-75 p-3 rounded-lg">
                    <p className="font-medium text-blue-900">P - Paced Breathing</p>
                    <p className="text-sm text-blue-800">Slow inhales/exhales</p>
                  </div>
                  <div className="bg-white bg-opacity-75 p-3 rounded-lg">
                    <p className="font-medium text-blue-900">P - Progressive Relaxation</p>
                    <p className="text-sm text-blue-800">Tense and release muscles</p>
                  </div>
                </div>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
                  Practice Now
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Skill Browser */}
        {!activeFeature && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-12">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">DBT Skill Browser</h3>
            
            {/* Category tabs */}
            <div className="flex overflow-x-auto pb-2 mb-6">
              {dbtSkills.map((category) => (
                <button
                  key={category.category}
                  onClick={() => setSelectedSkillCategory(category.category)}
                  className={`flex items-center px-4 py-2 whitespace-nowrap mr-2 rounded-full transition-colors ${
                    selectedSkillCategory === category.category 
                      ? `bg-${category.color}-100 text-${category.color}-800` 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <category.icon className={`h-4 w-4 mr-2 text-${category.color}-500`} />
                  {category.category}
                </button>
              ))}
            </div>
            
            {/* Skills list */}
            <div className="space-y-4">
              {dbtSkills.find(c => c.category === selectedSkillCategory)?.skills.map((skill) => (
                <div key={skill.name} className="border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setShowSkillDetails(showSkillDetails === skill.name ? null : skill.name)}
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50"
                  >
                    <h4 className="font-medium text-gray-900">{skill.name}</h4>
                    <ArrowRight className={`h-5 w-5 text-gray-400 transition-transform ${
                      showSkillDetails === skill.name ? 'rotate-90' : ''
                    }`} />
                  </button>
                  
                  {showSkillDetails === skill.name && (
                    <div className="p-4 border-t border-gray-200 bg-gray-50">
                      <p className="text-gray-700 mb-4">{skill.description}</p>
                      <div className="flex justify-between">
                        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                          Learn more
                        </button>
                        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                          Add to favorites
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Diary Card Feature Content */}
        {activeFeature === 'diary' && (
          <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-8">
            <div className="border-b border-gray-200 bg-gray-50 px-6 py-4">
              <h3 className="text-xl font-semibold text-gray-900">DBT Diary Card</h3>
              <p className="text-gray-600">Track your daily emotions, urges, and skills practice</p>
            </div>
            
            <div className="p-6">
              <div className="mb-6">
                <label htmlFor="diary-date" className="block text-sm font-medium text-gray-700 mb-1">
                  Select Date
                </label>
                <input
                  type="date"
                  id="diary-date"
                  value={diaryDate}
                  onChange={(e) => setDiaryDate(e.target.value)}
                  className="w-full max-w-xs border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div className="mb-6">
                <h4 className="text-lg font-medium text-gray-900 mb-2">Rate Your Emotions (0-5)</h4>
                <div className="grid gap-4 md:grid-cols-3">
                  {['Sadness', 'Anger', 'Fear', 'Joy', 'Shame', 'Guilt'].map((emotion) => (
                    <div key={emotion} className="flex items-center">
                      <span className="w-24 text-gray-700">{emotion}</span>
                      <input
                        type="range"
                        min="0"
                        max="5"
                        className="flex-1 mr-2"
                        defaultValue="2"
                      />
                      <span className="w-6 text-center text-gray-700">2</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="mb-6">
                <h4 className="text-lg font-medium text-gray-900 mb-2">Urges and Behaviors</h4>
                <div className="grid gap-4 md:grid-cols-2">
                  {['Self-harm', 'Suicidal urges', 'Substance use', 'Skipping therapy', 'Isolation', 'Avoidance'].map((urge) => (
                    <div key={urge} className="flex items-center">
                      <label className="flex items-center cursor-pointer">
                        <input type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
                        <span className="ml-2 text-gray-700">{urge}</span>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="mb-6">
                <h4 className="text-lg font-medium text-gray-900 mb-2">Skills Used Today</h4>
                <div className="grid gap-x-6 gap-y-3 md:grid-cols-3">
                  {['Mindfulness', 'Distress tolerance', 'Emotion regulation', 'Interpersonal effectiveness', 'Radical acceptance', 'Self-soothe', 'DEAR MAN', 'Opposite action', 'Check the facts'].map((skill) => (
                    <div key={skill} className="flex items-center">
                      <label className="flex items-center cursor-pointer">
                        <input type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" />
                        <span className="ml-2 text-gray-700">{skill}</span>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="mb-6">
                <label className="block text-lg font-medium text-gray-900 mb-2">
                  Notes
                </label>
                <textarea
                  rows={4}
                  className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Note any observations, patterns, or insights about your day..."
                ></textarea>
              </div>
              
              <div className="flex justify-end space-x-3">
                <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50">
                  Save Draft
                </button>
                <button className="px-4 py-2 border border-transparent rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700">
                  Save Entry
                </button>
              </div>
            </div>
            
            <div className="border-t border-gray-200 bg-gray-50 px-6 py-4">
              <h4 className="text-lg font-medium text-gray-900 mb-4">Recent Entries</h4>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Day</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Overall Mood</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Urges</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Skills Used</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {moodEntries.map((entry) => (
                      <tr key={entry.day} className="hover:bg-gray-50">
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">{entry.day}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{entry.mood}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">{entry.urges}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                          {entry.skills.join(", ")}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                          <button className="text-blue-600 hover:text-blue-900">View</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Journal Feature Content */}
        {activeFeature === 'journal' && (
          <Journal />
        )}

        {/* Privacy Feature Content */}
        {activeFeature === 'privacy' && (
          <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-8">
            <div className="border-b border-gray-200 bg-gray-50 px-6 py-4">
              <h3 className="text-xl font-semibold text-gray-900">Privacy Settings</h3>
              <p className="text-gray-600">Manage what information is shared with your support team</p>
            </div>
            
            <div className="p-6">
              <div className="mb-8">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Data Sharing Preferences</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-gray-200">
                    <div>
                      <p className="font-medium text-gray-900">Share Diary Card Summaries</p>
                      <p className="text-sm text-gray-500">Weekly summaries of mood patterns and skills usage</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between py-3 border-b border-gray-200">
                    <div>
                      <p className="font-medium text-gray-900">Share Journal Entry Highlights</p>
                      <p className="text-sm text-gray-500">Key insights you've marked as shareable</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between py-3 border-b border-gray-200">
                    <div>
                      <p className="font-medium text-gray-900">Goal Progress Updates</p>
                      <p className="text-sm text-gray-500">Progress on your SMART goals</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between py-3 border-b border-gray-200">
                    <div>
                      <p className="font-medium text-gray-900">Crisis Plan Access</p>
                      <p className="text-sm text-gray-500">Emergency contacts and crisis resources</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>
              </div>
              
              <div className="mb-8">
                <h4 className="text-lg font-medium text-gray-900 mb-4">Support Network</h4>
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <img 
                        src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80" 
                        alt="Therapist" 
                        className="h-10 w-10 rounded-full mr-3"
                      />
                      <div>
                        <p className="font-medium text-gray-900">Dr. Sarah Chen</p>
                        <p className="text-sm text-gray-500">Primary Therapist</p>
                      </div>
                    </div>
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                      Manage Access
                    </button>
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <img 
                        src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80" 
                        alt="Group Facilitator" 
                        className="h-10 w-10 rounded-full mr-3"
                      />
                      <div>
                        <p className="font-medium text-gray-900">James Wilson</p>
                        <p className="text-sm text-gray-500">Group Facilitator</p>
                      </div>
                    </div>
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                      Manage Access
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end">
                <button className="px-4 py-2 border border-transparent rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700">
                  Save Privacy Settings
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}