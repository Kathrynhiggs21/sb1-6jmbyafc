import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../services/supabaseClient';
import { getSMSPreferences, updateSMSPreferences } from '../services/smsService';
import { Save, Bell, Smartphone, AlertCircle, CheckCircle, Calendar, MessageSquare, Target } from 'lucide-react';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import { isValidPhoneNumber } from 'react-phone-number-input';

export function ProfileSettings() {
  const { session } = useAuth();
  
  // SMS Preferences
  const [phone, setPhone] = useState('');
  const [smsEnabled, setSmsEnabled] = useState(false);
  const [smsCommunityMessages, setSmsCommunityMessages] = useState(false);
  const [smsAppointmentReminders, setSmsAppointmentReminders] = useState(false);
  const [smsGoalReminders, setSmsGoalReminders] = useState(false);
  
  // Status states
  const [loading, setLoading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Load user preferences
  useEffect(() => {
    const loadPreferences = async () => {
      if (!session.user?.id) return;
      
      try {
        setLoading(true);
        
        // Get profile data
        const { data, error } = await supabase
          .from('profiles')
          .select('phone, sms_enabled, sms_community_messages, sms_appointment_reminders, sms_goal_reminders')
          .eq('id', session.user.id)
          .single();
        
        if (error) throw error;
        
        // Set states
        setPhone(data.phone || '');
        setSmsEnabled(data.sms_enabled || false);
        setSmsCommunityMessages(data.sms_community_messages || false);
        setSmsAppointmentReminders(data.sms_appointment_reminders || false);
        setSmsGoalReminders(data.sms_goal_reminders || false);
      } catch (err) {
        console.error('Error loading preferences:', err);
        setError('Failed to load your preferences. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    
    loadPreferences();
  }, [session.user?.id]);
  
  // Handle submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!session.user?.id) {
      setError('You must be logged in to update settings');
      return;
    }
    
    // Validate phone number if SMS is enabled
    if (smsEnabled && (!phone || !isValidPhoneNumber(phone))) {
      setError('Please enter a valid phone number to enable SMS notifications');
      return;
    }
    
    try {
      setLoading(true);
      setError(null);
      
      // Update preferences
      const updated = await updateSMSPreferences(session.user.id, {
        phone,
        smsEnabled,
        smsCommunityMessages,
        smsAppointmentReminders,
        smsGoalReminders
      });
      
      if (!updated) {
        throw new Error('Failed to update preferences');
      }
      
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving preferences:', err);
      setError('Failed to save your preferences. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Notification Settings</h2>
      
      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-800 rounded-lg p-4 flex items-center">
          <AlertCircle className="h-5 w-5 text-red-600 mr-3 flex-shrink-0" />
          <p className="text-sm">{error}</p>
        </div>
      )}
      
      {saveSuccess && (
        <div className="mb-4 bg-green-50 border border-green-200 text-green-800 rounded-lg p-4 flex items-center">
          <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
          <p className="text-sm">Your notification preferences have been saved!</p>
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="bg-white shadow-sm rounded-lg overflow-hidden mb-6">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <div className="flex items-center">
              <Bell className="h-5 w-5 text-gray-500 mr-2" />
              <h3 className="text-lg font-medium text-gray-900">General Notifications</h3>
            </div>
          </div>
          
          <div className="p-6 space-y-4">
            {/* Email Notifications Section */}
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-medium text-gray-900">Email Notifications</h4>
                  <p className="text-sm text-gray-500">Receive updates and alerts via email</p>
                </div>
                <div className="flex items-center h-6">
                  <input
                    id="email-notifications"
                    name="email-notifications"
                    type="checkbox"
                    checked={true}
                    disabled={true}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                </div>
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Email notifications are required for important system messages and cannot be disabled.
              </p>
            </div>
            
            {/* Divider */}
            <div className="border-t border-gray-200 my-4"></div>
            
            {/* SMS Notifications Section */}
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-medium text-gray-900">SMS Notifications</h4>
                  <p className="text-sm text-gray-500">Receive text message notifications</p>
                </div>
                <div className="flex items-center h-6">
                  <input
                    id="sms-enabled"
                    name="sms-enabled"
                    type="checkbox"
                    checked={smsEnabled}
                    onChange={(e) => setSmsEnabled(e.target.checked)}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                </div>
              </div>
              
              {smsEnabled && (
                <div className="mt-4 space-y-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Phone Number
                    </label>
                    <div className="w-full sm:max-w-xs">
                      <PhoneInput
                        international
                        placeholder="Enter phone number"
                        value={phone}
                        onChange={(value) => setPhone(value || '')}
                        inputClassName="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                      />
                    </div>
                    <p className="mt-1 text-xs text-gray-500">
                      Standard message rates may apply. You can opt out at any time.
                    </p>
                  </div>
                  
                  <div className="space-y-3 mt-4">
                    {/* Community Messages */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <MessageSquare className="h-4 w-4 text-gray-500 mr-2" />
                        <span className="text-sm text-gray-700">Community Messages</span>
                      </div>
                      <div>
                        <input
                          id="sms-community"
                          name="sms-community"
                          type="checkbox"
                          checked={smsCommunityMessages}
                          onChange={(e) => setSmsCommunityMessages(e.target.checked)}
                          disabled={!smsEnabled}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                      </div>
                    </div>
                    
                    {/* Appointment Reminders */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 text-gray-500 mr-2" />
                        <span className="text-sm text-gray-700">Appointment Reminders</span>
                      </div>
                      <div>
                        <input
                          id="sms-appointments"
                          name="sms-appointments"
                          type="checkbox"
                          checked={smsAppointmentReminders}
                          onChange={(e) => setSmsAppointmentReminders(e.target.checked)}
                          disabled={!smsEnabled}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                      </div>
                    </div>
                    
                    {/* Goal Reminders */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Target className="h-4 w-4 text-gray-500 mr-2" />
                        <span className="text-sm text-gray-700">Goal Reminders</span>
                      </div>
                      <div>
                        <input
                          id="sms-goals"
                          name="sms-goals"
                          type="checkbox"
                          checked={smsGoalReminders}
                          onChange={(e) => setSmsGoalReminders(e.target.checked)}
                          disabled={!smsEnabled}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className={`inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
              loading ? 'opacity-70 cursor-not-allowed' : ''
            }`}
          >
            <Save className="h-4 w-4 mr-2" />
            {loading ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </form>
    </div>
  );
}