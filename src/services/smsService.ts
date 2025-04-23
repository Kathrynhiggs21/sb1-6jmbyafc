import { supabase } from './supabaseClient';

/**
 * SMS Service
 * 
 * This service handles sending SMS notifications to users
 * through the Edge Function that connects to Twilio
 */

interface SMSRecipient {
  userId: string;
  phone: string;
  name: string;
}

interface SMSMessage {
  body: string;
  from?: string;
}

// Get user's SMS preferences
export const getSMSPreferences = async (userId: string) => {
  try {
    // Get the user's SMS preferences from the profile
    const { data, error } = await supabase
      .from('profiles')
      .select('phone, sms_enabled, sms_community_messages, sms_appointment_reminders, sms_goal_reminders')
      .eq('id', userId)
      .single();
    
    if (error) throw error;
    
    return {
      phone: data.phone,
      smsEnabled: data.sms_enabled || false,
      smsCommunityMessages: data.sms_community_messages || false,
      smsAppointmentReminders: data.sms_appointment_reminders || false,
      smsGoalReminders: data.sms_goal_reminders || false
    };
  } catch (error) {
    console.error('Error fetching SMS preferences:', error);
    return null;
  }
};

// Update user's SMS preferences
export const updateSMSPreferences = async (userId: string, preferences: {
  phone?: string;
  smsEnabled?: boolean;
  smsCommunityMessages?: boolean;
  smsAppointmentReminders?: boolean;
  smsGoalReminders?: boolean;
}) => {
  try {
    const { error } = await supabase
      .from('profiles')
      .update({
        phone: preferences.phone,
        sms_enabled: preferences.smsEnabled,
        sms_community_messages: preferences.smsCommunityMessages,
        sms_appointment_reminders: preferences.smsAppointmentReminders,
        sms_goal_reminders: preferences.smsGoalReminders
      })
      .eq('id', userId);
    
    if (error) throw error;
    
    return true;
  } catch (error) {
    console.error('Error updating SMS preferences:', error);
    return false;
  }
};

// Send an SMS via the edge function
export const sendSMS = async (to: string, message: string) => {
  try {
    const { data, error } = await supabase.functions.invoke('send-sms', {
      body: { 
        to,
        body: message
      }
    });
    
    if (error) throw error;
    
    return { success: true, data };
  } catch (error) {
    console.error('Error sending SMS:', error);
    return { success: false, error };
  }
};

// Send a community message to all users who have opted in
export const sendCommunityMessageSMS = async (message: SMSMessage, groupId?: string) => {
  try {
    // Get all users who have opted in to community messages
    let query = supabase
      .from('profiles')
      .select('id, phone, full_name')
      .eq('sms_enabled', true)
      .eq('sms_community_messages', true)
      .not('phone', 'is', null);

    // If a group ID is provided, only send to members of that group
    if (groupId) {
      // This assumes you have a group_members table linking users to groups
      const { data: groupMembers } = await supabase
        .from('group_members')
        .select('user_id')
        .eq('group_id', groupId);

      if (groupMembers && groupMembers.length > 0) {
        const memberIds = groupMembers.map(member => member.user_id);
        query = query.in('id', memberIds);
      }
    }

    const { data: recipients, error } = await query;
    
    if (error) throw error;
    
    // Send the SMS to each recipient
    const sendPromises = recipients.map((recipient: SMSRecipient) => {
      if (!recipient.phone) return Promise.resolve(); // Skip if no phone number
      
      const personalizedMessage = `theCenter: ${message.body}`;
      return sendSMS(recipient.phone, personalizedMessage);
    });
    
    await Promise.all(sendPromises);
    
    return { success: true, recipientCount: recipients.length };
  } catch (error) {
    console.error('Error sending community SMS:', error);
    return { success: false, error };
  }
};

// Send an appointment reminder via SMS
export const sendAppointmentReminderSMS = async (userId: string, appointment: {
  title: string;
  date: string;
  time: string;
  location?: string;
}) => {
  try {
    // Get user's SMS preferences
    const preferences = await getSMSPreferences(userId);
    
    if (!preferences || !preferences.phone || !preferences.smsEnabled || !preferences.smsAppointmentReminders) {
      return { success: false, reason: 'User has not enabled SMS appointment reminders' };
    }
    
    // Format the message
    const message = `theCenter Reminder: You have a ${appointment.title} on ${appointment.date} at ${appointment.time}${
      appointment.location ? ` at ${appointment.location}` : ''
    }`;
    
    return await sendSMS(preferences.phone, message);
  } catch (error) {
    console.error('Error sending appointment reminder SMS:', error);
    return { success: false, error };
  }
};

// Send a goal reminder via SMS
export const sendGoalReminderSMS = async (userId: string, goal: {
  title: string;
  dueDate?: string;
  progress?: number;
}) => {
  try {
    // Get user's SMS preferences
    const preferences = await getSMSPreferences(userId);
    
    if (!preferences || !preferences.phone || !preferences.smsEnabled || !preferences.smsGoalReminders) {
      return { success: false, reason: 'User has not enabled SMS goal reminders' };
    }
    
    // Format the message
    let message = `theCenter Goal Reminder: ${goal.title}`;
    
    if (goal.dueDate) {
      message += ` - Due on ${goal.dueDate}`;
    }
    
    if (goal.progress !== undefined) {
      message += ` - Current progress: ${goal.progress}%`;
    }
    
    return await sendSMS(preferences.phone, message);
  } catch (error) {
    console.error('Error sending goal reminder SMS:', error);
    return { success: false, error };
  }
};

export default {
  getSMSPreferences,
  updateSMSPreferences,
  sendSMS,
  sendCommunityMessageSMS,
  sendAppointmentReminderSMS,
  sendGoalReminderSMS
};