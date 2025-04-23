import React, { useState, useEffect } from 'react';
import { User, Settings, Edit2, Camera, LogOut, MapPin, Calendar, Link as LinkIcon, MessageSquare, Heart, Image, Grid, Activity, Target, Smartphone } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ProfileSettings } from './ProfileSettings';

interface Profile {
  id: string;
  username: string;
  full_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  created_at: string | null;
  updated_at: string | null;
  phone?: string;
  sms_enabled?: boolean;
}

interface UserPhoto {
  id: string;
  url: string;
  caption: string;
  date: string;
}

interface UserMessage {
  id: string;
  content: string;
  created_at: string;
  is_private: boolean;
}

export function ProfilePage() {
  const { session } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('photos');
  const [editMode, setEditMode] = useState(false);
  const [editedProfile, setEditedProfile] = useState<Partial<Profile>>({});
  const [showSettings, setShowSettings] = useState(false);
  
  // Mock data for photos
  const [photos, setPhotos] = useState<UserPhoto[]>([
    {
      id: '1',
      url: 'https://images.unsplash.com/photo-1551651651-05a23d5c4fa2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      caption: 'Morning meditation session',
      date: '2025-01-15'
    },
    {
      id: '2',
      url: 'https://images.unsplash.com/photo-1600618528240-fb9fc964b853?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      caption: 'Daily journal practice',
      date: '2025-01-20'
    },
    {
      id: '3',
      url: 'https://images.unsplash.com/photo-1538511627353-e4283dceaea2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      caption: 'Mindfulness reading session',
      date: '2025-01-25'
    },
    {
      id: '4',
      url: 'https://images.unsplash.com/photo-1487956382158-bb926046304a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      caption: 'Yoga practice by the window',
      date: '2025-01-30'
    }
  ]);

  // Mock messages data
  const [messages, setMessages] = useState<UserMessage[]>([
    {
      id: '1',
      content: 'Made significant progress with my mindfulness practice today!',
      created_at: '2025-02-01T14:30:00.000Z',
      is_private: false
    },
    {
      id: '2',
      content: 'Trying a new meditation technique this week',
      created_at: '2025-01-28T09:15:00.000Z',
      is_private: false
    },
    {
      id: '3',
      content: 'Really enjoyed today\'s group session on DBT skills',
      created_at: '2025-01-25T16:45:00.000Z',
      is_private: false
    }
  ]);

  // Mock activity data
  const [activities, setActivities] = useState([
    {
      id: '1',
      type: 'goal_progress',
      title: 'Daily Meditation',
      progress: 75,
      date: '2025-02-02T08:30:00.000Z'
    },
    {
      id: '2',
      type: 'mood_check',
      title: 'Morning Check-in',
      mood: 'Calm',
      date: '2025-02-02T08:15:00.000Z'
    },
    {
      id: '3',
      type: 'goal_complete',
      title: 'Weekly Journaling',
      date: '2025-02-01T19:30:00.000Z'
    }
  ]);

  // Use session data for profile information
  useEffect(() => {
    const initializeProfile = async () => {
      try {
        setLoading(true);
        
        if (session.profile) {
          setProfile(session.profile as Profile);
          setEditedProfile(session.profile as Profile);
        } else {
          // Fallback to mock data if no session profile
          const mockProfile = {
            id: '1',
            username: 'mindfuluser',
            full_name: 'Jamie Smith',
            avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80',
            bio: 'Wellness enthusiast | Mindfulness practitioner | Documenting my mental health journey',
            created_at: '2024-10-01T00:00:00.000Z',
            updated_at: '2025-01-15T00:00:00.000Z',
            phone: '+1234567890',
            sms_enabled: true
          };
          setProfile(mockProfile);
          setEditedProfile(mockProfile);
        }
      } catch (err) {
        console.error('Error initializing profile:', err);
        setError('Failed to load profile data');
      } finally {
        setLoading(false);
      }
    };
    
    initializeProfile();
  }, [session.profile]);

  const handleSaveProfile = () => {
    if (profile) {
      setProfile({...profile, ...editedProfile});
      setEditMode(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEditedProfile(prev => ({ ...prev, [name]: value }));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="text-red-500 mb-4">Error loading profile data</div>
        <button 
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          onClick={() => window.location.reload()}
        >
          Try Again
        </button>
      </div>
    );
  }

  // Show the settings component if settings are being viewed
  if (showSettings) {
    return (
      <div className="min-h-screen bg-gray-50 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">Account Settings</h1>
            <button
              onClick={() => setShowSettings(false)}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              Back to Profile
            </button>
          </div>
          
          {/* Tab navigation for settings */}
          <div className="mb-8 border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button className="border-blue-500 text-blue-600 whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm">
                Profile Information
              </button>
              <button className="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm">
                Password & Security
              </button>
              <button className="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm">
                Notification Preferences
              </button>
              <button className="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm">
                Privacy Settings
              </button>
            </nav>
          </div>
          
          <ProfileSettings />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 pb-32 pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Cover Photo Area */}
            <div className="h-48 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-lg shadow-inner"></div>
            
            {/* Profile Picture and Info */}
            <div className="flex flex-col md:flex-row items-center md:items-end -mt-16 md:-mt-24 px-4 sm:px-6">
              <div className="relative">
                <img 
                  src={profile.avatar_url || 'https://via.placeholder.com/150'} 
                  alt={profile.full_name || profile.username}
                  className="w-32 h-32 rounded-full border-4 border-white bg-white object-cover"
                />
                {editMode ? (
                  <button className="absolute bottom-0 right-0 p-1 bg-blue-600 text-white rounded-full">
                    <Camera className="h-4 w-4" />
                  </button>
                ) : null}
              </div>
              
              <div className="md:ml-6 mt-4 md:mt-0 text-center md:text-left flex-1">
                {editMode ? (
                  <div className="space-y-2">
                    <input
                      type="text"
                      name="full_name"
                      value={editedProfile.full_name || ''}
                      onChange={handleInputChange}
                      className="text-xl font-bold p-1 border rounded w-full md:w-auto"
                      placeholder="Full Name"
                    />
                    <div className="flex items-center">
                      <span className="text-gray-600 mr-1">@</span>
                      <input
                        type="text"
                        name="username"
                        value={editedProfile.username || ''}
                        onChange={handleInputChange}
                        className="p-1 border rounded flex-1"
                        placeholder="username"
                      />
                    </div>
                  </div>
                ) : (
                  <>
                    <h1 className="text-2xl font-bold text-gray-900">{profile.full_name}</h1>
                    <p className="text-gray-600">@{profile.username}</p>
                  </>
                )}
                
                <div className="mt-1 flex flex-wrap justify-center md:justify-start gap-3">
                  <span className="inline-flex items-center text-sm text-gray-600">
                    <MapPin className="h-4 w-4 mr-1" />
                    New York, NY
                  </span>
                  <span className="inline-flex items-center text-sm text-gray-600">
                    <Calendar className="h-4 w-4 mr-1" />
                    Joined {formatDate(profile.created_at || '')}
                  </span>
                  {profile.sms_enabled && profile.phone && (
                    <span className="inline-flex items-center text-sm text-blue-600">
                      <Smartphone className="h-4 w-4 mr-1" />
                      SMS Enabled
                    </span>
                  )}
                </div>
              </div>
              
              <div className="mt-4 md:mt-0 flex space-x-2">
                {editMode ? (
                  <>
                    <button 
                      onClick={handleSaveProfile}
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                    >
                      Save Changes
                    </button>
                    <button 
                      onClick={() => {
                        setEditMode(false);
                        setEditedProfile(profile);
                      }}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition-colors"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button 
                      onClick={() => setEditMode(true)}
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                    >
                      <Edit2 className="h-4 w-4 mr-1 inline" />
                      Edit Profile
                    </button>
                    <button 
                      onClick={() => setShowSettings(true)}
                      className="px-4 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
                    >
                      <Settings className="h-4 w-4 mr-1 inline" />
                      Settings
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Profile Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24">
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          {/* Bio Section */}
          <div className="mb-6">
            <h2 className="text-lg font-medium text-gray-900 mb-2">About</h2>
            {editMode ? (
              <textarea
                name="bio"
                value={editedProfile.bio || ''}
                onChange={handleInputChange}
                className="w-full p-2 border rounded"
                rows={3}
                placeholder="Tell us about yourself"
              />
            ) : (
              <p className="text-gray-700">{profile.bio}</p>
            )}
          </div>
          
          {/* Stats Section */}
          <div className="grid grid-cols-3 gap-4 border-t border-gray-100 pt-4">
            <div className="text-center">
              <div className="text-xl font-semibold text-gray-900">{photos.length}</div>
              <div className="text-sm text-gray-600">Photos</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-semibold text-gray-900">{messages.length}</div>
              <div className="text-sm text-gray-600">Posts</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-semibold text-gray-900">85%</div>
              <div className="text-sm text-gray-600">Goal Progress</div>
            </div>
          </div>
        </div>
        
        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('photos')}
                className={`py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === 'photos'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Image className="h-4 w-4 mr-2 inline" />
                Photos
              </button>
              <button
                onClick={() => setActiveTab('activity')}
                className={`py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === 'activity'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Activity className="h-4 w-4 mr-2 inline" />
                Activity
              </button>
              <button
                onClick={() => setActiveTab('posts')}
                className={`py-4 px-6 border-b-2 font-medium text-sm ${
                  activeTab === 'posts'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <MessageSquare className="h-4 w-4 mr-2 inline" />
                Posts
              </button>
            </nav>
          </div>
        </div>
        
        {/* Tab Content */}
        <div className="mb-8">
          {/* Photos Tab */}
          {activeTab === 'photos' && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-900">My Photos</h2>
                <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
                  <Camera className="h-4 w-4 mr-1 inline" />
                  Upload Photo
                </button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {photos.map(photo => (
                  <div key={photo.id} className="group relative rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                    <img 
                      src={photo.url} 
                      alt={photo.caption} 
                      className="h-64 w-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                      <p className="text-white font-medium">{photo.caption}</p>
                      <p className="text-gray-300 text-sm">{formatDate(photo.date)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Activity Tab */}
          {activeTab === 'activity' && (
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
              
              <div className="space-y-4">
                {activities.map(activity => (
                  <div key={activity.id} className="bg-white rounded-lg shadow-sm p-4 border border-gray-100">
                    <div className="flex items-start">
                      <div className="bg-blue-100 p-2 rounded-full mr-4">
                        {activity.type === 'goal_progress' && <Target className="h-5 w-5 text-blue-600" />}
                        {activity.type === 'mood_check' && <Activity className="h-5 w-5 text-blue-600" />}
                        {activity.type === 'goal_complete' && <CheckCircle className="h-5 w-5 text-blue-600" />}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <h3 className="font-medium text-gray-900">{activity.title}</h3>
                          <span className="text-sm text-gray-500">{formatDate(activity.date)}</span>
                        </div>
                        
                        {activity.type === 'goal_progress' && (
                          <div className="mt-2">
                            <div className="flex items-center">
                              <div className="flex-1 bg-gray-200 rounded-full h-2">
                                <div 
                                  className="bg-blue-600 h-2 rounded-full" 
                                  style={{ width: `${(activity as any).progress}%` }}
                                ></div>
                              </div>
                              <span className="ml-2 text-sm text-gray-600">{(activity as any).progress}%</span>
                            </div>
                          </div>
                        )}
                        
                        {activity.type === 'mood_check' && (
                          <p className="text-gray-600 mt-1">
                            Mood: <span className="font-medium">{(activity as any).mood}</span>
                          </p>
                        )}
                        
                        {activity.type === 'goal_complete' && (
                          <p className="text-green-600 mt-1">Goal completed!</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Posts Tab */}
          {activeTab === 'posts' && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-900">My Posts</h2>
                <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
                  <MessageSquare className="h-4 w-4 mr-1 inline" />
                  New Post
                </button>
              </div>
              
              <div className="space-y-4">
                {messages.map(message => (
                  <div key={message.id} className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
                    <div className="flex items-start">
                      <img 
                        src={profile.avatar_url || 'https://via.placeholder.com/40'} 
                        alt={profile.username}
                        className="h-10 w-10 rounded-full mr-4"
                      />
                      <div className="flex-1">
                        <div className="flex justify-between">
                          <div>
                            <h3 className="font-medium text-gray-900">{profile.full_name}</h3>
                            <p className="text-sm text-gray-500">@{profile.username}</p>
                          </div>
                          <span className="text-sm text-gray-500">{formatDate(message.created_at)}</span>
                        </div>
                        <p className="mt-2 text-gray-700">{message.content}</p>
                        <div className="mt-4 flex items-center space-x-4">
                          <button className="flex items-center text-gray-500 hover:text-blue-600">
                            <Heart className="h-4 w-4 mr-1" />
                            <span>Like</span>
                          </button>
                          <button className="flex items-center text-gray-500 hover:text-blue-600">
                            <MessageSquare className="h-4 w-4 mr-1" />
                            <span>Comment</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CheckCircle(props: { className: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}