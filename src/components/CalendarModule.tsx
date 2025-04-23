import React, { useState, useEffect } from 'react';
import { Video, Phone, Calendar, FileText, ChevronLeft, ChevronRight, Plus, Check, X, Clock, Users, Edit, MessageSquare, Paperclip, Download, ExternalLink, BookOpen, ListChecks, Brain, Filter, Search, Sliders, AlertCircle, ArrowRight, UserPlus, Briefcase, Heart, Target, User, MapPin, Trash2, Clipboard, RefreshCw, Bell } from 'lucide-react';

type MeetingType = 'video' | 'phone' | 'in-person';

type Meeting = {
  id: string;
  title: string;
  date: Date;
  time: string;
  duration: string;
  type: MeetingType;
  category: 'work' | 'personal' | 'goal';
  meetingUrl?: string;
  meetingId?: string;
  passcode?: string;
  dialIn?: string;
  attendees?: Person[];
  description?: string;
  location?: string;
  materials?: { name: string; url: string }[];
  summary?: string;
  homework?: HomeworkItem[];
  isIOP?: boolean;
  isRecurring?: boolean;
  reminderTime?: number; // minutes before
  preparationTime?: number; // minutes before
  colorLabel?: string;
  notes?: string;
};

type Person = {
  id: string;
  name: string;
  email?: string;
  role?: string;
  avatar?: string;
};

type HomeworkItem = {
  id: string;
  description: string;
  dueDate: Date;
  completed: boolean;
  aiGenerated?: boolean;
};

type ViewMode = 'month' | 'week' | 'day' | 'agenda';

type CategoryFilter = {
  work: boolean;
  personal: boolean;
  goal: boolean;
};

type TimeSlot = {
  start: string;
  end: string;
};

export function CalendarModule() {
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [viewMode, setViewMode] = useState<ViewMode>('month');
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);
  const [isCreatingMeeting, setIsCreatingMeeting] = useState<boolean>(false);
  const [showAddHomework, setShowAddHomework] = useState<boolean>(false);
  const [newHomework, setNewHomework] = useState<string>('');
  const [showMeetingSummary, setShowMeetingSummary] = useState<boolean>(false);
  const [categoryFilters, setCategoryFilters] = useState<CategoryFilter>({
    work: true,
    personal: true,
    goal: true
  });
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [timeSlots] = useState<TimeSlot[]>([
    { start: '08:00', end: '08:30' },
    { start: '08:30', end: '09:00' },
    { start: '09:00', end: '09:30' },
    { start: '09:30', end: '10:00' },
    { start: '10:00', end: '10:30' },
    { start: '10:30', end: '11:00' },
    { start: '11:00', end: '11:30' },
    { start: '11:30', end: '12:00' },
    { start: '12:00', end: '12:30' },
    { start: '12:30', end: '13:00' },
    { start: '13:00', end: '13:30' },
    { start: '13:30', end: '14:00' },
    { start: '14:00', end: '14:30' },
    { start: '14:30', end: '15:00' },
    { start: '15:00', end: '15:30' },
    { start: '15:30', end: '16:00' },
    { start: '16:00', end: '16:30' },
    { start: '16:30', end: '17:00' },
    { start: '17:00', end: '17:30' },
    { start: '17:30', end: '18:00' }
  ]);

  // New meeting form state
  const [newMeeting, setNewMeeting] = useState<Partial<Meeting>>({
    title: '',
    date: new Date(),
    time: '10:00 AM - 11:00 AM EST',
    duration: '1 hour',
    type: 'video',
    category: 'work',
    attendees: [],
    description: '',
    reminderTime: 15,
    preparationTime: 30,
    colorLabel: '#2563EB', // Blue
    notes: ''
  });
  
  // Generate dates for the current month view
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };
  
  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };
  
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDayOfMonth = getFirstDayOfMonth(year, month);
  
  // Initialize with sample meetings
  useEffect(() => {
    generateSampleMeetings();
  }, []);

  const generateSampleMeetings = () => {
    // Generate work meetings
    const workMeetings: Meeting[] = [
      {
        id: '1',
        title: 'Team Standup',
        date: new Date(year, month, 10),
        time: '9:00 AM - 9:30 AM EST',
        duration: '30 minutes',
        type: 'video',
        category: 'work',
        meetingUrl: 'https://meet.google.com/abc-defg-hij',
        meetingId: '123 456 789',
        passcode: '987654',
        attendees: [
          { id: '1', name: 'Sarah Johnson', email: 'sarah@example.com', role: 'Product Manager', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80' },
          { id: '2', name: 'Michael Chen', email: 'michael@example.com', role: 'Developer', avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80' },
          { id: '3', name: 'David Garcia', email: 'david@example.com', role: 'Designer', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80' }
        ],
        description: 'Daily team sync to discuss progress and blockers',
        reminderTime: 15,
        preparationTime: 15,
        colorLabel: '#2563EB',
        isRecurring: true,
        notes: 'Remember to prepare your status update before the meeting'
      },
      {
        id: '2',
        title: 'Client Presentation',
        date: new Date(year, month, 15),
        time: '2:00 PM - 3:30 PM EST',
        duration: '1.5 hours',
        type: 'video',
        category: 'work',
        meetingUrl: 'https://meet.google.com/xyz-uvwx-rst',
        meetingId: '987 654 321',
        passcode: '123456',
        attendees: [
          { id: '4', name: 'Emma Wilson', email: 'emma@example.com', role: 'Client', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80' },
          { id: '5', name: 'James Smith', email: 'james@example.com', role: 'Sales Director', avatar: 'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80' }
        ],
        description: 'Final presentation of the project deliverables to the client',
        materials: [
          { name: 'Project Presentation.pdf', url: '#' },
          { name: 'Demo Video', url: '#' }
        ],
        reminderTime: 30,
        preparationTime: 60,
        colorLabel: '#2563EB',
        notes: 'Practice the presentation at least once before the meeting'
      },
      {
        id: '3',
        title: 'Product Strategy Meeting',
        date: new Date(year, month, 20),
        time: '11:00 AM - 12:30 PM EST',
        duration: '1.5 hours',
        type: 'video',
        category: 'work',
        meetingUrl: 'https://meet.google.com/mno-pqrs-tuv',
        meetingId: '456 789 012',
        attendees: [
          { id: '1', name: 'Sarah Johnson', email: 'sarah@example.com', role: 'Product Manager', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80' },
          { id: '6', name: 'Robert Taylor', email: 'robert@example.com', role: 'CEO', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80' }
        ],
        description: 'Quarterly planning session for product roadmap',
        reminderTime: 15,
        preparationTime: 45,
        colorLabel: '#2563EB',
        notes: 'Bring data on user engagement for discussion'
      }
    ];

    // Generate personal therapy appointments
    const personalMeetings: Meeting[] = [
      {
        id: '4',
        title: 'DBT Skills Group',
        date: new Date(year, month, 12),
        time: '2:00 PM - 3:30 PM EST',
        duration: '1.5 hours',
        type: 'video',
        category: 'personal',
        meetingUrl: 'https://meet.google.com/wkx-gsov-znz?authuser=0',
        dialIn: '+1 (123) 456-7890',
        attendees: [
          { id: '7', name: 'Dr. Sarah Chen', role: 'Therapist', avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80' },
          { id: '8', name: 'Michael Brown', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80' },
          { id: '9', name: 'Emma Wilson', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80' },
          { id: '10', name: 'David Garcia', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80' }
        ],
        description: 'Weekly DBT skills group focusing on mindfulness and distress tolerance.',
        materials: [
          { name: 'DBT Workbook Pages 12-15', url: '#' },
          { name: 'Mindfulness Exercise Guide', url: '#' }
        ],
        summary: 'Today\'s session focused on the "Observe" skill in mindfulness. We practiced noticing our environment using all five senses without judging or labeling. Dr. Chen led us through a mindful eating exercise with raisins, focusing on texture, taste, and sensations. The group shared their experiences afterward, noting how different the exercise felt from their usual eating habits.',
        homework: [
          { id: 'hw1', description: 'Practice mindful eating during at least one meal per day', dueDate: new Date(year, month, 19), completed: false },
          { id: 'hw2', description: 'Complete the "Observing Sounds" worksheet on page 15', dueDate: new Date(year, month, 19), completed: true }
        ],
        reminderTime: 15,
        preparationTime: 30,
        colorLabel: '#10B981',
        isRecurring: true,
        notes: 'Bring completed homework from last session'
      },
      {
        id: '5',
        title: 'Individual Therapy Session',
        date: new Date(year, month, 14),
        time: '1:00 PM - 2:00 PM EST',
        duration: '1 hour',
        type: 'video',
        category: 'personal',
        meetingUrl: 'https://meet.google.com/klm-nopq-rst',
        attendees: [
          { id: '7', name: 'Dr. Sarah Chen', role: 'Therapist', avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80' }
        ],
        description: 'Weekly individual therapy session.',
        reminderTime: 15,
        preparationTime: 30,
        colorLabel: '#10B981',
        isRecurring: true,
        notes: 'Topics to discuss: anxiety management progress, work stress'
      }
    ];

    // Generate goal-related meetings
    const goalMeetings: Meeting[] = [
      {
        id: '6',
        title: 'Mindfulness Practice',
        date: new Date(year, month, 11),
        time: '8:00 AM - 8:30 AM EST',
        duration: '30 minutes',
        type: 'in-person',
        category: 'goal',
        description: 'Daily mindfulness meditation practice',
        reminderTime: 15,
        colorLabel: '#F59E0B',
        isRecurring: true,
        notes: 'Use the Headspace app guided meditation'
      },
      {
        id: '7',
        title: 'Goal Review: Social Media Reduction',
        date: new Date(year, month, 18),
        time: '7:00 PM - 7:30 PM EST',
        duration: '30 minutes',
        type: 'in-person',
        category: 'goal',
        description: 'Weekly review of progress on reducing social media usage',
        reminderTime: 15,
        colorLabel: '#F59E0B',
        isRecurring: true,
        notes: 'Review screen time stats for the week'
      }
    ];

    // Combine all meetings
    setMeetings([...workMeetings, ...personalMeetings, ...goalMeetings]);
  };
  
  // Previous and next month navigation
  const goToPreviousMonth = () => {
    const newDate = new Date(currentDate);
    if (viewMode === 'month') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else if (viewMode === 'week') {
      newDate.setDate(newDate.getDate() - 7);
    } else if (viewMode === 'day') {
      newDate.setDate(newDate.getDate() - 1);
    }
    setCurrentDate(newDate);
  };
  
  const goToNextMonth = () => {
    const newDate = new Date(currentDate);
    if (viewMode === 'month') {
      newDate.setMonth(newDate.getMonth() + 1);
    } else if (viewMode === 'week') {
      newDate.setDate(newDate.getDate() + 7);
    } else if (viewMode === 'day') {
      newDate.setDate(newDate.getDate() + 1);
    }
    setCurrentDate(newDate);
  };
  
  const goToToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedDate(today);
  };

  // Change calendar view
  const changeView = (view: ViewMode) => {
    setViewMode(view);
    setSelectedDate(currentDate);
    setSelectedMeeting(null);
  };
  
  // Format date for display
  const formatMonthYear = (date: Date) => {
    if (viewMode === 'month') {
      return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    } else if (viewMode === 'week') {
      const startOfWeek = new Date(date);
      startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(endOfWeek.getDate() + 6);
      
      if (startOfWeek.getMonth() === endOfWeek.getMonth()) {
        return `${startOfWeek.toLocaleDateString('en-US', { month: 'long' })} ${startOfWeek.getDate()}-${endOfWeek.getDate()}, ${startOfWeek.getFullYear()}`;
      } else if (startOfWeek.getFullYear() === endOfWeek.getFullYear()) {
        return `${startOfWeek.toLocaleDateString('en-US', { month: 'short' })} ${startOfWeek.getDate()} - ${endOfWeek.toLocaleDateString('en-US', { month: 'short' })} ${endOfWeek.getDate()}, ${startOfWeek.getFullYear()}`;
      } else {
        return `${startOfWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} - ${endOfWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
      }
    } else if (viewMode === 'day') {
      return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    } else {
      return 'Agenda View';
    }
  };
  
  // Find meetings for the selected date
  const getMeetingsForDate = (date: Date) => {
    return meetings
      .filter(meeting => 
        meeting.date.getDate() === date.getDate() &&
        meeting.date.getMonth() === date.getMonth() &&
        meeting.date.getFullYear() === date.getFullYear() &&
        categoryFilters[meeting.category]
      )
      .filter(meeting => 
        !searchTerm || 
        meeting.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        meeting.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        meeting.attendees?.some(attendee => 
          attendee.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
  };
  
  const getSelectedDateMeetings = () => {
    return getMeetingsForDate(selectedDate);
  };
  
  // Check if a specific date has meetings
  const hasMeetings = (date: Date) => {
    return meetings.some(meeting => 
      meeting.date.getDate() === date.getDate() &&
      meeting.date.getMonth() === date.getMonth() &&
      meeting.date.getFullYear() === date.getFullYear() &&
      categoryFilters[meeting.category]
    );
  };
  
  // Determine if a date is today
  const isToday = (date: Date) => {
    const today = new Date();
    return date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear();
  };
  
  // Determine if a date is selected
  const isSelected = (date: Date) => {
    return date.getDate() === selectedDate.getDate() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getFullYear() === selectedDate.getFullYear();
  };
  
  // Is this date a weekday?
  const isWeekday = (date: Date) => {
    const day = date.getDay();
    return day !== 0 && day !== 6; // 0 is Sunday, 6 is Saturday
  };
  
  // Get dates for the current week
  const getWeekDates = () => {
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
    
    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);
      return date;
    });
  };

  // Toggle category filter
  const toggleCategoryFilter = (category: keyof CategoryFilter) => {
    setCategoryFilters({
      ...categoryFilters,
      [category]: !categoryFilters[category]
    });
  };

  // Create a new meeting
  const createMeeting = () => {
    if (!newMeeting.title || !newMeeting.date || !newMeeting.time) {
      return; // Basic validation
    }
    
    const meeting: Meeting = {
      id: Date.now().toString(),
      title: newMeeting.title || 'Untitled Meeting',
      date: newMeeting.date || new Date(),
      time: newMeeting.time,
      duration: newMeeting.duration || '1 hour',
      type: newMeeting.type || 'video',
      category: newMeeting.category || 'work',
      meetingUrl: newMeeting.meetingUrl,
      meetingId: newMeeting.meetingId,
      passcode: newMeeting.passcode,
      dialIn: newMeeting.dialIn,
      attendees: newMeeting.attendees || [],
      description: newMeeting.description,
      location: newMeeting.location,
      reminderTime: newMeeting.reminderTime,
      preparationTime: newMeeting.preparationTime,
      colorLabel: newMeeting.colorLabel,
      isRecurring: newMeeting.isRecurring,
      notes: newMeeting.notes
    };
    
    setMeetings([...meetings, meeting]);
    setNewMeeting({
      title: '',
      date: new Date(),
      time: '10:00 AM - 11:00 AM EST',
      duration: '1 hour',
      type: 'video',
      category: 'work',
      reminderTime: 15,
      preparationTime: 30,
      colorLabel: '#2563EB'
    });
    setIsCreatingMeeting(false);
  };

  // Toggle homework completion
  const toggleHomeworkComplete = (homeworkId: string) => {
    if (!selectedMeeting) return;
    
    const updatedHomework = selectedMeeting.homework?.map(item => 
      item.id === homeworkId ? { ...item, completed: !item.completed } : item
    );
    
    setSelectedMeeting({
      ...selectedMeeting,
      homework: updatedHomework
    });
    
    // Update the meeting in the main meetings list
    setMeetings(meetings.map(meeting => 
      meeting.id === selectedMeeting.id
        ? { ...meeting, homework: updatedHomework }
        : meeting
    ));
  };

  // Add new homework item
  const handleAddHomework = () => {
    if (!selectedMeeting || !newHomework.trim()) return;
    
    const newItem: HomeworkItem = {
      id: `hw${Date.now()}`,
      description: newHomework,
      dueDate: new Date(selectedMeeting.date.getTime() + 7 * 24 * 60 * 60 * 1000), // One week later
      completed: false
    };
    
    const updatedHomework = selectedMeeting.homework 
      ? [...selectedMeeting.homework, newItem] 
      : [newItem];
    
    setSelectedMeeting({
      ...selectedMeeting,
      homework: updatedHomework
    });
    
    // Update the meeting in the main meetings list
    setMeetings(meetings.map(meeting => 
      meeting.id === selectedMeeting.id
        ? { ...meeting, homework: updatedHomework }
        : meeting
    ));
    
    setNewHomework('');
    setShowAddHomework(false);
  };

  // Get color for meeting based on category
  const getMeetingCategoryColor = (category: Meeting['category']) => {
    switch (category) {
      case 'work':
        return 'bg-blue-500';
      case 'personal':
        return 'bg-green-500';
      case 'goal':
        return 'bg-orange-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getCategoryLabel = (category: Meeting['category']) => {
    switch (category) {
      case 'work':
        return { name: 'Work', color: 'bg-blue-100 text-blue-800', icon: Briefcase };
      case 'personal':
        return { name: 'Personal', color: 'bg-green-100 text-green-800', icon: Heart };
      case 'goal':
        return { name: 'Goal', color: 'bg-orange-100 text-orange-800', icon: Target };
      default:
        return { name: 'Other', color: 'bg-gray-100 text-gray-800', icon: Calendar };
    }
  };

  // Get icon based on meeting type
  const getMeetingTypeIcon = (type: MeetingType) => {
    switch (type) {
      case 'video':
        return <Video className="h-4 w-4" />;
      case 'phone':
        return <Phone className="h-4 w-4" />;
      case 'in-person':
        return <Users className="h-4 w-4" />;
      default:
        return <Calendar className="h-4 w-4" />;
    }
  };
  
  // Render calendar days
  const renderMonthView = () => {
    const days = [];
    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    
    // Render day names (Sun, Mon, etc.)
    for (let i = 0; i < 7; i++) {
      days.push(
        <div key={`header-${i}`} className="text-center py-2 font-medium text-gray-500">
          {daysOfWeek[i]}
        </div>
      );
    }
    
    // Render empty cells for days before the first day of the month
    for (let i = 0; i < firstDayOfMonth; i++) {
      days.push(<div key={`empty-${i}`} className="p-2 border border-gray-100"></div>);
    }
    
    // Render the days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const hasEventsToday = hasMeetings(date);
      const todayEvents = getMeetingsForDate(date);
      const isWeekdayClass = isWeekday(date) ? 'bg-blue-50/30' : '';
      const todayClass = isToday(date) ? 'bg-blue-50 font-bold' : '';
      const selectedClass = isSelected(date) ? 'bg-blue-100 border-blue-300' : 'hover:bg-gray-50';
      
      days.push(
        <div 
          key={`day-${day}`} 
          className={`p-2 border border-gray-100 cursor-pointer transition-colors ${todayClass} ${selectedClass} ${isWeekdayClass} min-h-[80px]`}
          onClick={() => setSelectedDate(date)}
        >
          <div className="flex justify-between items-center">
            <span>{day}</span>
            {hasEventsToday && (
              <div className="flex space-x-1">
                {todayEvents.some(e => e.category === 'work') && (
                  <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                )}
                {todayEvents.some(e => e.category === 'personal') && (
                  <div className="h-2 w-2 rounded-full bg-green-500"></div>
                )}
                {todayEvents.some(e => e.category === 'goal') && (
                  <div className="h-2 w-2 rounded-full bg-orange-500"></div>
                )}
              </div>
            )}
          </div>
          
          {/* Preview of events (max 3) */}
          {hasEventsToday && (
            <div className="mt-1 space-y-1">
              {todayEvents.slice(0, 2).map((meeting) => (
                <div 
                  key={meeting.id} 
                  className={`text-xs p-1 rounded truncate text-white ${getMeetingCategoryColor(meeting.category)}`}
                >
                  {meeting.title}
                </div>
              ))}
              {todayEvents.length > 2 && (
                <div className="text-xs text-gray-500 text-center">
                  +{todayEvents.length - 2} more
                </div>
              )}
            </div>
          )}
        </div>
      );
    }
    
    return (
      <div className="grid grid-cols-7 gap-0">
        {days}
      </div>
    );
  };

  // Render week view
  const renderWeekView = () => {
    const weekDates = getWeekDates();
    
    return (
      <div className="border rounded-lg overflow-hidden">
        <div className="grid grid-cols-8 border-b">
          <div className="p-2 border-r bg-gray-50"></div>
          {weekDates.map((date, index) => {
            const isSelectedDay = isSelected(date);
            const isTodayDay = isToday(date);
            
            return (
              <div 
                key={index}
                className={`text-center p-2 cursor-pointer ${
                  isSelectedDay ? 'bg-blue-100 font-medium' : isTodayDay ? 'bg-blue-50' : 'hover:bg-gray-50'
                }`}
                onClick={() => setSelectedDate(date)}
              >
                <div className="text-sm font-medium">{date.toLocaleDateString('en-US', { weekday: 'short' })}</div>
                <div className={`${isTodayDay ? 'bg-blue-600 text-white' : ''} rounded-full w-6 h-6 mx-auto flex items-center justify-center`}>
                  {date.getDate()}
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="grid grid-cols-8" style={{ height: '700px' }}>
          <div className="border-r">
            {timeSlots.map((slot, index) => (
              <div key={index} className="h-8 text-xs text-gray-500 pr-2 text-right relative -top-3">
                {slot.start}
              </div>
            ))}
          </div>
          
          {weekDates.map((date, dayIndex) => {
            const dayMeetings = getMeetingsForDate(date);
            
            return (
              <div key={dayIndex} className="relative">
                {/* Time slot grid */}
                {timeSlots.map((_, slotIndex) => (
                  <div 
                    key={slotIndex} 
                    className="h-8 border-b border-r border-gray-100"
                    onClick={() => {
                      setNewMeeting({
                        ...newMeeting, 
                        date: date, 
                        time: timeSlots[slotIndex].start + ' - ' + timeSlots[slotIndex].end
                      });
                      setIsCreatingMeeting(true);
                    }}
                  ></div>
                ))}
                
                {/* Meetings */}
                {dayMeetings.map((meeting, meetingIndex) => {
                  const startTime = meeting.time.split(' - ')[0];
                  const startHour = parseInt(startTime.split(':')[0]);
                  const startMinute = parseInt(startTime.split(':')[1]);
                  
                  // Calculate position
                  const timeSlotHeight = 32; // matches the h-8 class (32px)
                  const top = (startHour - 8) * 2 * timeSlotHeight + (startMinute / 30) * timeSlotHeight;
                  
                  // Calculate height based on duration
                  const durationMatch = meeting.duration.match(/(\d+(\.\d+)?)(\s+)?(hour|minute)s?/);
                  let durationInMinutes = 60; // default 1 hour
                  
                  if (durationMatch) {
                    const value = parseFloat(durationMatch[1]);
                    const unit = durationMatch[4];
                    
                    if (unit === 'hour') {
                      durationInMinutes = value * 60;
                    } else if (unit === 'minute') {
                      durationInMinutes = value;
                    }
                  }
                  
                  const height = (durationInMinutes / 30) * timeSlotHeight;
                  
                  return (
                    <div
                      key={meetingIndex}
                      className={`absolute left-0 right-0 mx-1 rounded py-1 px-2 overflow-hidden shadow-sm ${getMeetingCategoryColor(meeting.category)} text-white`}
                      style={{ top: `${top}px`, height: `${height}px` }}
                      onClick={() => setSelectedMeeting(meeting)}
                    >
                      <div className="text-xs font-semibold truncate">{meeting.title}</div>
                      <div className="text-xs truncate opacity-80">{startTime}</div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Render day view
  const renderDayView = () => {
    const dayMeetings = getMeetingsForDate(selectedDate).sort((a, b) => {
      const aStartTime = a.time.split(' - ')[0];
      const bStartTime = b.time.split(' - ')[0];
      
      // Convert to 24-hour format for comparison
      const aHours = parseInt(aStartTime.split(':')[0]);
      const aMinutes = parseInt(aStartTime.split(':')[1]);
      const aIsPM = aStartTime.includes('PM') && aHours !== 12;
      const aHour24 = aIsPM ? aHours + 12 : aHours;
      
      const bHours = parseInt(bStartTime.split(':')[0]);
      const bMinutes = parseInt(bStartTime.split(':')[1]);
      const bIsPM = bStartTime.includes('PM') && bHours !== 12;
      const bHour24 = bIsPM ? bHours + 12 : bHours;
      
      if (aHour24 === bHour24) {
        return aMinutes - bMinutes;
      }
      return aHour24 - bHour24;
    });
    
    return (
      <div className="border rounded-lg overflow-hidden">
        <div className="bg-gray-50 p-4 border-b">
          <h3 className="font-medium text-lg text-gray-900">
            {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </h3>
        </div>
        
        <div className="divide-y divide-gray-100">
          {timeSlots.map((slot, index) => {
            const slotMeetings = dayMeetings.filter(meeting => {
              const meetingStart = meeting.time.split(' - ')[0];
              return meetingStart.includes(slot.start);
            });
            
            return (
              <div key={index} className="flex group">
                <div className="w-20 py-3 px-2 text-right text-sm text-gray-500 bg-gray-50 border-r border-gray-100">
                  {slot.start}
                </div>
                <div className="flex-1 min-h-[60px] p-2 relative hover:bg-gray-50"
                  onClick={() => {
                    setNewMeeting({
                      ...newMeeting, 
                      date: selectedDate, 
                      time: slot.start + ' - ' + slot.end
                    });
                    setIsCreatingMeeting(true);
                  }}
                >
                  {slotMeetings.length > 0 ? (
                    <div className="space-y-2">
                      {slotMeetings.map((meeting) => (
                        <div 
                          key={meeting.id} 
                          className={`p-2 rounded ${getMeetingCategoryColor(meeting.category)} text-white shadow-sm cursor-pointer`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedMeeting(meeting);
                          }}
                        >
                          <div className="flex items-center justify-between">
                            <div className="font-medium">{meeting.title}</div>
                            <div className="text-sm">{meeting.time}</div>
                          </div>
                          <div className="text-sm opacity-90">{meeting.description}</div>
                          <div className="flex items-center mt-1 text-xs opacity-80">
                            <div className="flex items-center mr-3">
                              {getMeetingTypeIcon(meeting.type)}
                              <span className="ml-1">{meeting.type.charAt(0).toUpperCase() + meeting.type.slice(1)}</span>
                            </div>
                            {meeting.attendees && meeting.attendees.length > 0 && (
                              <div className="flex items-center">
                                <Users className="h-3 w-3 mr-1" />
                                <span>{meeting.attendees.length} attendee{meeting.attendees.length !== 1 ? 's' : ''}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="h-full flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <div className="text-sm text-gray-400">Click to add event</div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Render agenda view
  const renderAgendaView = () => {
    // Group meetings by date
    const groupedMeetings: { [key: string]: Meeting[] } = {};
    
    meetings
      .filter(meeting => categoryFilters[meeting.category])
      .filter(meeting => 
        !searchTerm || 
        meeting.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        meeting.description?.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .forEach(meeting => {
        const dateKey = meeting.date.toLocaleDateString();
        if (!groupedMeetings[dateKey]) {
          groupedMeetings[dateKey] = [];
        }
        groupedMeetings[dateKey].push(meeting);
      });
    
    const sortedDates = Object.keys(groupedMeetings).sort((a, b) => {
      return new Date(a).getTime() - new Date(b).getTime();
    });
    
    return (
      <div className="space-y-6">
        {sortedDates.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-gray-900 mb-1">No events found</h3>
            <p className="text-gray-500 mb-4">Try adjusting your filters or search terms</p>
            <button 
              onClick={() => {
                setSearchTerm('');
                setCategoryFilters({ work: true, personal: true, goal: true });
              }}
              className="px-4 py-2 text-sm text-blue-600 border border-blue-300 rounded hover:bg-blue-50"
            >
              <RefreshCw className="h-3 w-3 mr-1 inline" />
              Reset filters
            </button>
          </div>
        ) : (
          sortedDates.map(dateKey => (
            <div key={dateKey}>
              <div className="sticky top-0 bg-white z-10 mb-2">
                <h3 className="text-lg font-semibold text-gray-900 py-2 border-b border-gray-200">
                  {new Date(dateKey).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    month: 'long', 
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </h3>
              </div>
              
              <div className="space-y-2 ml-2">
                {groupedMeetings[dateKey]
                  .sort((a, b) => {
                    const aTime = a.time.split(' - ')[0];
                    const bTime = b.time.split(' - ')[0];
                    
                    // Extract hours and minutes
                    const aMatch = aTime.match(/(\d+):(\d+)\s*(AM|PM)/i);
                    const bMatch = bTime.match(/(\d+):(\d+)\s*(AM|PM)/i);
                    
                    if (!aMatch || !bMatch) return 0;
                    
                    let aHour = parseInt(aMatch[1]);
                    const aMinute = parseInt(aMatch[2]);
                    const aIsPM = aMatch[3].toUpperCase() === 'PM' && aHour !== 12;
                    
                    let bHour = parseInt(bMatch[1]);
                    const bMinute = parseInt(bMatch[2]);
                    const bIsPM = bMatch[3].toUpperCase() === 'PM' && bHour !== 12;
                    
                    // Convert to 24-hour format for comparison
                    aHour = aIsPM ? aHour + 12 : aHour === 12 && !aIsPM ? 0 : aHour;
                    bHour = bIsPM ? bHour + 12 : bHour === 12 && !bIsPM ? 0 : bHour;
                    
                    if (aHour !== bHour) {
                      return aHour - bHour;
                    } else {
                      return aMinute - bMinute;
                    }
                  })
                  .map(meeting => (
                    <div 
                      key={meeting.id}
                      className="flex border border-gray-200 rounded-lg overflow-hidden hover:shadow-sm transition-shadow cursor-pointer"
                      onClick={() => setSelectedMeeting(meeting)}
                    >
                      <div className={`w-2 ${getMeetingCategoryColor(meeting.category)}`}></div>
                      <div className="flex-1 p-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium text-gray-900">{meeting.title}</h4>
                            <div className="text-sm text-gray-600">{meeting.time}</div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className={`flex items-center justify-center h-7 w-7 rounded-full ${
                              meeting.type === 'video' ? 'bg-blue-100 text-blue-600' :
                              meeting.type === 'phone' ? 'bg-green-100 text-green-600' :
                              'bg-purple-100 text-purple-600'
                            }`}>
                              {meeting.type === 'video' ? (
                                <Video className="h-3.5 w-3.5" />
                              ) : meeting.type === 'phone' ? (
                                <Phone className="h-3.5 w-3.5" />
                              ) : (
                                <Users className="h-3.5 w-3.5" />
                              )}
                            </div>
                            <div className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-800">
                              {meeting.duration}
                            </div>
                          </div>
                        </div>
                        
                        {meeting.description && (
                          <p className="text-sm text-gray-600 mt-1 line-clamp-1">
                            {meeting.description}
                          </p>
                        )}
                        
                        {meeting.attendees && meeting.attendees.length > 0 && (
                          <div className="mt-2">
                            <div className="flex -space-x-2 overflow-hidden">
                              {meeting.attendees.slice(0, 3).map((attendee, index) => (
                                <img
                                  key={index}
                                  className="inline-block h-6 w-6 rounded-full ring-2 ring-white"
                                  src={attendee.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80'}
                                  alt={attendee.name}
                                />
                              ))}
                              {meeting.attendees.length > 3 && (
                                <span className="flex items-center justify-center h-6 w-6 rounded-full bg-gray-200 text-gray-600 text-xs font-medium ring-2 ring-white">
                                  +{meeting.attendees.length - 3}
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))
                }
              </div>
            </div>
          ))
        )}
      </div>
    );
  };

  // Generate IOP meetings for every weekday in the current month
  const generateIOPMeetings = () => {
    const iopMeetings: Meeting[] = [];
    const startDate = new Date(year, month, 1);
    const endDate = new Date(year, month + 1, 0);
    
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
      // Skip weekends (0 = Sunday, 6 = Saturday)
      if (d.getDay() !== 0 && d.getDay() !== 6) {
        iopMeetings.push({
          id: `iop-${d.toISOString()}`,
          title: 'IOP Session',
          date: new Date(d),
          time: '10:00 AM - 12:00 PM EST',
          duration: '2 hours',
          type: 'video',
          category: 'personal',
          meetingUrl: 'https://meet.google.com/wkx-gsov-znz?authuser=0',
          description: 'Daily Intensive Outpatient Program session',
          isIOP: true,
          isRecurring: true,
          colorLabel: '#10B981',
          reminderTime: 15,
          preparationTime: 30
        });
      }
    }
    
    return iopMeetings;
  };

  const selectedDateMeetings = getSelectedDateMeetings().sort((a, b) => {
    // Sort by time
    const aStart = a.time.split(' - ')[0];
    const bStart = b.time.split(' - ')[0];
    
    // Extract hours and minutes
    const aMatch = aStart.match(/(\d+):(\d+)\s*(AM|PM)/i);
    const bMatch = bStart.match(/(\d+):(\d+)\s*(AM|PM)/i);
    
    if (!aMatch || !bMatch) return 0;
    
    let aHour = parseInt(aMatch[1]);
    const aMinute = parseInt(aMatch[2]);
    const aIsPM = aMatch[3].toUpperCase() === 'PM' && aHour !== 12;
    
    let bHour = parseInt(bMatch[1]);
    const bMinute = parseInt(bMatch[2]);
    const bIsPM = bMatch[3].toUpperCase() === 'PM' && bHour !== 12;
    
    // Convert to 24-hour format for comparison
    aHour = aIsPM ? aHour + 12 : aHour === 12 && !aIsPM ? 0 : aHour;
    bHour = bIsPM ? bHour + 12 : bHour === 12 && !bIsPM ? 0 : bHour;
    
    if (aHour !== bHour) {
      return aHour - bHour;
    } else {
      return aMinute - bMinute;
    }
  });

  // Get all meetings (including IOP)
  const allMeetings = [...meetings, ...generateIOPMeetings()];

  // Get upcoming events (limited to next 3 events)
  const getUpcomingEvents = () => {
    const now = new Date();
    
    return allMeetings
      .filter(meeting => {
        const meetingDateTime = new Date(meeting.date);
        const meetingTime = meeting.time.split(' - ')[0]; // Get start time
        const match = meetingTime.match(/(\d+):(\d+)\s*(AM|PM)/i);
        
        if (match) {
          let hours = parseInt(match[1]);
          const minutes = parseInt(match[2]);
          const isPM = match[3].toUpperCase() === 'PM' && hours !== 12;
          const isAM = match[3].toUpperCase() === 'AM' && hours === 12;
          
          hours = isPM ? hours + 12 : isAM ? 0 : hours;
          
          meetingDateTime.setHours(hours, minutes, 0, 0);
        }
        
        return meetingDateTime >= now;
      })
      .filter(meeting => categoryFilters[meeting.category])
      .sort((a, b) => {
        const aDate = new Date(a.date);
        const bDate = new Date(b.date);
        
        const aTime = a.time.split(' - ')[0];
        const bTime = b.time.split(' - ')[0];
        
        const aMatch = aTime.match(/(\d+):(\d+)\s*(AM|PM)/i);
        const bMatch = bTime.match(/(\d+):(\d+)\s*(AM|PM)/i);
        
        if (aMatch && bMatch) {
          let aHours = parseInt(aMatch[1]);
          const aMinutes = parseInt(aMatch[2]);
          const aIsPM = aMatch[3].toUpperCase() === 'PM' && aHours !== 12;
          const aIsAM = aMatch[3].toUpperCase() === 'AM' && aHours === 12;
          
          let bHours = parseInt(bMatch[1]);
          const bMinutes = parseInt(bMatch[2]);
          const bIsPM = bMatch[3].toUpperCase() === 'PM' && bHours !== 12;
          const bIsAM = bMatch[3].toUpperCase() === 'AM' && bHours === 12;
          
          aHours = aIsPM ? aHours + 12 : aIsAM ? 0 : aHours;
          bHours = bIsPM ? bHours + 12 : bIsAM ? 0 : bHours;
          
          aDate.setHours(aHours, aMinutes, 0, 0);
          bDate.setHours(bHours, bMinutes, 0, 0);
        }
        
        return aDate.getTime() - bDate.getTime();
      })
      .slice(0, 3);
  };

  // Helper function for preparation time display
  const getPreparationTime = (meeting: Meeting) => {
    if (!meeting.preparationTime) return '';
    
    const meetingTime = meeting.time.split(' - ')[0]; // Get start time
    const match = meetingTime.match(/(\d+):(\d+)\s*(AM|PM)/i);
    
    if (!match) return '';
    
    let hours = parseInt(match[1]);
    const minutes = parseInt(match[2]);
    const isPM = match[3].toUpperCase() === 'PM' && hours !== 12;
    const isAM = match[3].toUpperCase() === 'AM' && hours === 12;
    
    hours = isPM ? hours + 12 : isAM ? 0 : hours;
    
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    date.setMinutes(date.getMinutes() - (meeting.preparationTime || 0));
    
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };
  
  // Helper function for reminder time display
  const getReminderTime = (meeting: Meeting) => {
    if (!meeting.reminderTime) return '';
    
    const meetingTime = meeting.time.split(' - ')[0]; // Get start time
    const match = meetingTime.match(/(\d+):(\d+)\s*(AM|PM)/i);
    
    if (!match) return '';
    
    let hours = parseInt(match[1]);
    const minutes = parseInt(match[2]);
    const isPM = match[3].toUpperCase() === 'PM' && hours !== 12;
    const isAM = match[3].toUpperCase() === 'AM' && hours === 12;
    
    hours = isPM ? hours + 12 : isAM ? 0 : hours;
    
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    date.setMinutes(date.getMinutes() - (meeting.reminderTime || 0));
    
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  };

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-2 md:mb-0">Calendar</h2>
            
            <div className="flex flex-wrap gap-2">
              {/* Search */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search events..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              {/* View selector */}
              <div className="inline-flex rounded-md shadow-sm">
                <button
                  onClick={() => changeView('month')}
                  className={`relative inline-flex items-center px-4 py-2 rounded-l-md border ${
                    viewMode === 'month'
                      ? 'bg-blue-600 text-white border-blue-600 z-10'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  Month
                </button>
                <button
                  onClick={() => changeView('week')}
                  className={`relative inline-flex items-center px-4 py-2 border-t border-b ${
                    viewMode === 'week'
                      ? 'bg-blue-600 text-white border-blue-600 z-10'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  Week
                </button>
                <button
                  onClick={() => changeView('day')}
                  className={`relative inline-flex items-center px-4 py-2 border-t border-b ${
                    viewMode === 'day'
                      ? 'bg-blue-600 text-white border-blue-600 z-10'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  Day
                </button>
                <button
                  onClick={() => changeView('agenda')}
                  className={`relative inline-flex items-center px-4 py-2 rounded-r-md border ${
                    viewMode === 'agenda'
                      ? 'bg-blue-600 text-white border-blue-600 z-10'
                      : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  Agenda
                </button>
              </div>
              
              {/* Category filters */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleCategoryFilter('work')}
                  className={`flex items-center gap-1 px-3 py-2 rounded-md text-xs font-medium ${
                    categoryFilters.work 
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  <Briefcase className="h-3 w-3" />
                  <span>Work</span>
                </button>
                
                <button
                  onClick={() => toggleCategoryFilter('personal')}
                  className={`flex items-center gap-1 px-3 py-2 rounded-md text-xs font-medium ${
                    categoryFilters.personal 
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  <Heart className="h-3 w-3" />
                  <span>Personal</span>
                </button>
                
                <button
                  onClick={() => toggleCategoryFilter('goal')}
                  className={`flex items-center gap-1 px-3 py-2 rounded-md text-xs font-medium ${
                    categoryFilters.goal 
                      ? 'bg-orange-100 text-orange-800'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  <Target className="h-3 w-3" />
                  <span>Goals</span>
                </button>
              </div>
              
              {/* Add button */}
              <button
                onClick={() => {
                  setNewMeeting({
                    ...newMeeting,
                    date: selectedDate
                  });
                  setIsCreatingMeeting(true);
                }}
                className="ml-auto inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                <Plus className="h-5 w-5 mr-1" />
                Add Event
              </button>
            </div>
          </div>
          
          {/* Calendar Header */}
          <div className="flex justify-between items-center bg-white rounded-lg shadow-sm p-4 mb-4">
            <div className="flex items-center space-x-2">
              <button 
                onClick={goToPreviousMonth} 
                className="p-2 rounded-full hover:bg-gray-100"
              >
                <ChevronLeft className="h-5 w-5 text-gray-600" />
              </button>
              <h3 className="text-xl font-semibold text-gray-900">{formatMonthYear(currentDate)}</h3>
              <button 
                onClick={goToNextMonth} 
                className="p-2 rounded-full hover:bg-gray-100"
              >
                <ChevronRight className="h-5 w-5 text-gray-600" />
              </button>
            </div>
            <button 
              onClick={goToToday}
              className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Today
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Calendar Section */}
          <div className="lg:w-8/12">
            <div className="bg-white rounded-lg shadow-sm p-4 mb-8">
              {viewMode === 'month' && renderMonthView()}
              {viewMode === 'week' && renderWeekView()}
              {viewMode === 'day' && renderDayView()}
              {viewMode === 'agenda' && renderAgendaView()}
              
              {/* Legend */}
              {viewMode === 'month' && (
                <div className="mt-4 flex flex-wrap items-center text-sm text-gray-600 gap-3">
                  <div className="flex items-center">
                    <div className="h-3 w-3 bg-blue-50 border border-gray-200 mr-1"></div>
                    <span>Today</span>
                  </div>
                  <div className="flex items-center">
                    <div className="h-3 w-3 bg-blue-100 border border-blue-300 mr-1"></div>
                    <span>Selected</span>
                  </div>
                  <div className="flex items-center">
                    <div className="h-3 w-3 bg-blue-50/30 border border-gray-200 mr-1"></div>
                    <span>Weekday</span>
                  </div>
                  <div className="flex items-center">
                    <div className="h-2 w-2 rounded-full bg-blue-500 mr-1"></div>
                    <span>Work</span>
                  </div>
                  <div className="flex items-center">
                    <div className="h-2 w-2 rounded-full bg-green-500 mr-1"></div>
                    <span>Personal</span>
                  </div>
                  <div className="flex items-center">
                    <div className="h-2 w-2 rounded-full bg-orange-500 mr-1"></div>
                    <span>Goal</span>
                  </div>
                </div>
              )}
            </div>
            
            {/* Meetings for selected date (only show in month view) */}
            {viewMode === 'month' && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                  </h3>
                  <button 
                    onClick={() => {
                      setNewMeeting({
                        ...newMeeting,
                        date: selectedDate
                      });
                      setIsCreatingMeeting(true);
                    }}
                    className="flex items-center px-3 py-1 text-sm bg-blue-600 text-white rounded-md"
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add Event
                  </button>
                </div>
                
                {selectedDateMeetings.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500">No scheduled events on this day</p>
                    <p className="text-sm text-gray-400 mt-1">Select a different date or add a new event</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {selectedDateMeetings.map(meeting => (
                      <div 
                        key={meeting.id} 
                        className={`border rounded-lg p-4 cursor-pointer transition-shadow hover:shadow-md ${
                          selectedMeeting?.id === meeting.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
                        } ${meeting.isIOP ? 'border-l-4 border-l-green-600' : ''}`}
                        onClick={() => setSelectedMeeting(meeting)}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1 pr-4">
                            <div className="flex items-center space-x-2 mb-2">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryLabel(meeting.category).color}`}>
                                {meeting.type === 'video' ? <Video className="h-3 w-3 mr-1" /> : meeting.type === 'phone' ? <Phone className="h-3 w-3 mr-1" /> : <Users className="h-3 w-3 mr-1" />}
                                {meeting.type.charAt(0).toUpperCase() + meeting.type.slice(1)}
                              </span>
                              {meeting.isRecurring && (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                                  Recurring
                                </span>
                              )}
                              {meeting.category === 'work' && (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                  <Briefcase className="h-3 w-3 mr-1" />
                                  Work
                                </span>
                              )}
                              {meeting.category === 'personal' && (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                  <Heart className="h-3 w-3 mr-1" />
                                  Personal
                                </span>
                              )}
                              {meeting.category === 'goal' && (
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                                  <Target className="h-3 w-3 mr-1" />
                                  Goal
                                </span>
                              )}
                            </div>
                            <h4 className="font-medium text-gray-900">{meeting.title}</h4>
                            <div className="mt-1 flex items-center text-sm text-gray-600">
                              <Clock className="h-4 w-4 mr-1" />
                              <span>{meeting.time}</span>
                              <span className="mx-2">•</span>
                              <span>{meeting.duration}</span>
                            </div>
                            {meeting.description && (
                              <p className="mt-2 text-sm text-gray-600">{meeting.description}</p>
                            )}
                          </div>
                          {meeting.attendees && meeting.attendees.length > 0 && (
                            <div className="flex -space-x-1 overflow-hidden">
                              {meeting.attendees.slice(0, 3).map((attendee, index) => (
                                <img
                                  key={index}
                                  className="inline-block h-8 w-8 rounded-full ring-2 ring-white"
                                  src={attendee.avatar}
                                  alt={attendee.name}
                                />
                              ))}
                              {meeting.attendees.length > 3 && (
                                <span className="flex items-center justify-center h-8 w-8 rounded-full bg-gray-200 ring-2 ring-white text-xs font-medium">
                                  +{meeting.attendees.length - 3}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                        
                        {/* Meeting actions */}
                        <div className="mt-3 flex items-center justify-end gap-3 text-sm">
                          {meeting.meetingUrl && (
                            <a 
                              href={meeting.meetingUrl} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:text-blue-800 inline-flex items-center"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <Video className="h-4 w-4 mr-1" />
                              Join
                            </a>
                          )}
                          <button className="text-gray-600 hover:text-gray-800 inline-flex items-center">
                            <Bell className="h-4 w-4 mr-1" />
                            Remind
                          </button>
                          <button className="text-gray-600 hover:text-gray-800 inline-flex items-center">
                            <Edit className="h-4 w-4 mr-1" />
                            Edit
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
          
          {/* Meeting Details Section */}
          <div className="lg:w-4/12 space-y-6">
            {selectedMeeting ? (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center">
                    <div className="mr-3">
                      <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
                        selectedMeeting.category === 'work' ? 'bg-blue-100 text-blue-600' :
                        selectedMeeting.category === 'personal' ? 'bg-green-100 text-green-600' :
                        'bg-orange-100 text-orange-600'
                      }`}>
                        {selectedMeeting.type === 'video' ? (
                          <Video className="h-5 w-5" />
                        ) : selectedMeeting.type === 'phone' ? (
                          <Phone className="h-5 w-5" />
                        ) : (
                          <Users className="h-5 w-5" />
                        )}
                      </div>
                    </div>
                    <div>
                      {selectedMeeting && (
                        <>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryLabel(selectedMeeting.category).color}`}>
                            {React.createElement(getCategoryLabel(selectedMeeting.category).icon, { className: "h-3 w-3 mr-1" })}
                            {getCategoryLabel(selectedMeeting.category).name}
                          </span>
                          <h3 className="text-xl font-semibold text-gray-900 mt-1">{selectedMeeting.title}</h3>
                        </>
                      )}
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedMeeting(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                
                <div className="space-y-4 mb-6">
                  <div className="flex items-start">
                    <Calendar className="h-5 w-5 text-gray-500 mt-0.5 mr-3" />
                    <div>
                      <p className="text-gray-900">{selectedMeeting.date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                      <p className="text-sm text-gray-600">{selectedMeeting.time} ({selectedMeeting.duration})</p>
                      {selectedMeeting.isRecurring && (
                        <span className="text-xs text-purple-600 flex items-center mt-1">
                          <RefreshCw className="h-3 w-3 mr-1" />
                          Recurring event
                        </span>
                      )}
                    </div>
                  </div>
                  
                  {(selectedMeeting.preparationTime || selectedMeeting.reminderTime) && (
                    <div className="flex items-start">
                      <Bell className="h-5 w-5 text-gray-500 mt-0.5 mr-3" />
                      <div>
                        {selectedMeeting.preparationTime && (
                          <p className="text-sm text-gray-700">
                            <span className="text-blue-600 font-medium">{selectedMeeting.preparationTime} min preparation</span> at {getPreparationTime(selectedMeeting)}
                          </p>
                        )}
                        {selectedMeeting.reminderTime && (
                          <p className="text-sm text-gray-700">
                            <span className="text-blue-600 font-medium">{selectedMeeting.reminderTime} min reminder</span> at {getReminderTime(selectedMeeting)}
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                  
                  {selectedMeeting.type === 'video' && selectedMeeting.meetingUrl && (
                    <div className="flex items-start">
                      <Video className="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
                      <div>
                        <div className="flex items-center">
                          <p className="text-gray-900">Video Conference</p>
                          {selectedMeeting.meetingId && (
                            <span className="ml-2 text-xs text-gray-500">ID: {selectedMeeting.meetingId}</span>
                          )}
                        </div>
                        <a 
                          href={selectedMeeting.meetingUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-800 text-sm flex items-center"
                        >
                          Join Meeting
                          <ExternalLink className="h-3 w-3 ml-1" />
                        </a>
                        {selectedMeeting.passcode && (
                          <div className="mt-1 text-sm">
                            <span className="text-gray-500">Passcode:</span> 
                            <span className="font-mono ml-1">{selectedMeeting.passcode}</span>
                            <button 
                              onClick={() => {
                                navigator.clipboard.writeText(selectedMeeting.passcode || '');
                                // Show a toast or feedback here
                              }}
                              className="ml-1 text-blue-600 hover:text-blue-800"
                            >
                              <Clipboard className="h-3.5 w-3.5 inline" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  
                  {selectedMeeting.type === 'phone' && selectedMeeting.dialIn && (
                    <div className="flex items-start">
                      <Phone className="h-5 w-5 text-green-600 mt-0.5 mr-3" />
                      <div>
                        <p className="text-gray-900">Dial-in</p>
                        <p className="text-sm text-gray-600">{selectedMeeting.dialIn}</p>
                      </div>
                    </div>
                  )}
                  
                  {selectedMeeting.location && (
                    <div className="flex items-start">
                      <MapPin className="h-5 w-5 text-red-500 mt-0.5 mr-3" />
                      <div>
                        <p className="text-gray-900">Location</p>
                        <p className="text-sm text-gray-600">{selectedMeeting.location}</p>
                      </div>
                    </div>
                  )}
                  
                  {selectedMeeting.attendees && selectedMeeting.attendees.length > 0 && (
                    <div className="flex items-start">
                      <Users className="h-5 w-5 text-purple-600 mt-0.5 mr-3" />
                      <div>
                        <p className="text-gray-900 mb-2">Attendees ({selectedMeeting.attendees.length})</p>
                        <div className="space-y-2">
                          {selectedMeeting.attendees.map((person, index) => (
                            <div key={index} className="flex items-center">
                              <img 
                                src={person.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80'} 
                                alt={person.name} 
                                className="h-6 w-6 rounded-full mr-2" 
                              />
                              <div>
                                <p className="text-sm font-medium text-gray-900">{person.name}</p>
                                {person.role && <p className="text-xs text-gray-500">{person.role}</p>}
                              </div>
                            </div>
                          ))}
                        </div>
                        {selectedMeeting.category === 'work' && (
                          <button className="mt-2 text-sm text-blue-600 hover:text-blue-800 flex items-center">
                            <UserPlus className="h-3.5 w-3.5 mr-1" />
                            Invite more people
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                  
                  {selectedMeeting.description && (
                    <div className="flex items-start">
                      <FileText className="h-5 w-5 text-gray-500 mt-0.5 mr-3" />
                      <div>
                        <p className="text-gray-900">Description</p>
                        <p className="text-sm text-gray-600 mt-1">{selectedMeeting.description}</p>
                      </div>
                    </div>
                  )}

                  {selectedMeeting.notes && (
                    <div className="flex items-start">
                      <MessageSquare className="h-5 w-5 text-gray-500 mt-0.5 mr-3" />
                      <div>
                        <p className="text-gray-900">Notes</p>
                        <p className="text-sm text-gray-600 mt-1">{selectedMeeting.notes}</p>
                      </div>
                    </div>
                  )}
                </div>
                
                {/* Materials */}
                {selectedMeeting.materials && selectedMeeting.materials.length > 0 && (
                  <div className="mt-6 border-t border-gray-200 pt-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">Materials</h4>
                      <button className="text-sm text-blue-600 hover:text-blue-800 flex items-center">
                        <Paperclip className="h-4 w-4 mr-1" />
                        Add File
                      </button>
                    </div>
                    <div className="space-y-2">
                      {selectedMeeting.materials.map((material, index) => (
                        <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-md">
                          <div className="flex items-center">
                            <BookOpen className="h-4 w-4 text-gray-500 mr-2" />
                            <span className="text-sm text-gray-700">{material.name}</span>
                          </div>
                          <a href={material.url} className="text-blue-600 hover:text-blue-800">
                            <Download className="h-4 w-4" />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* Meeting Summary */}
                {selectedMeeting.summary && (
                  <div className="mt-6 border-t border-gray-200 pt-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900">Meeting Summary</h4>
                      <button 
                        onClick={() => setShowMeetingSummary(!showMeetingSummary)}
                        className="text-sm text-blue-600 hover:text-blue-800"
                      >
                        {showMeetingSummary ? 'Hide' : 'Show'}
                      </button>
                    </div>
                    {showMeetingSummary && (
                      <div className="p-3 bg-gray-50 rounded-md text-sm text-gray-700">
                        {selectedMeeting.summary}
                      </div>
                    )}
                  </div>
                )}
                
                {/* Homework */}
                {selectedMeeting.category === 'personal' && (
                  <div className="mt-6 border-t border-gray-200 pt-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-gray-900">Homework</h4>
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => setShowAddHomework(true)}
                          className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
                        >
                          <Plus className="h-4 w-4 mr-1" />
                          Add Item
                        </button>
                      </div>
                    </div>
                    
                    {showAddHomework && (
                      <div className="mb-3 p-3 bg-gray-50 rounded-md">
                        <input
                          type="text"
                          value={newHomework}
                          onChange={(e) => setNewHomework(e.target.value)}
                          placeholder="Enter homework item..."
                          className="w-full mb-2 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 text-sm"
                        />
                        <div className="flex justify-end space-x-2">
                          <button 
                            onClick={() => setShowAddHomework(false)}
                            className="px-2 py-1 text-xs text-gray-700 hover:bg-gray-200 rounded"
                          >
                            Cancel
                          </button>
                          <button 
                            onClick={handleAddHomework}
                            disabled={!newHomework.trim()}
                            className="px-2 py-1 text-xs bg-blue-600 text-white rounded disabled:opacity-50"
                          >
                            Add
                          </button>
                        </div>
                      </div>
                    )}
                    
                    {selectedMeeting.homework && selectedMeeting.homework.length > 0 ? (
                      <div className="space-y-2">
                        {selectedMeeting.homework.map(item => (
                          <div 
                            key={item.id} 
                            className={`flex items-start p-2 rounded-md ${
                              item.completed ? 'bg-green-50' : 'bg-gray-50'
                            }`}
                          >
                            <button 
                              onClick={() => toggleHomeworkComplete(item.id)}
                              className={`flex-shrink-0 h-5 w-5 rounded border ${
                                item.completed 
                                  ? 'bg-green-500 border-green-500 text-white' 
                                  : 'border-gray-300'
                              } mr-3 flex items-center justify-center`}
                            >
                              {item.completed && <Check className="h-3 w-3" />}
                            </button>
                            <div className="flex-1">
                              <p className={`text-sm ${item.completed ? 'text-gray-500 line-through' : 'text-gray-700'}`}>
                                {item.description}
                                {item.aiGenerated && (
                                  <span className="ml-2 inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                                    AI
                                  </span>
                                )}
                              </p>
                              <p className="text-xs text-gray-500 mt-1">
                                Due: {item.dueDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-4 bg-gray-50 rounded-md">
                        <ListChecks className="h-6 w-6 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-500">No homework assigned yet</p>
                      </div>
                    )}
                  </div>
                )}
                
                {/* Meeting Actions */}
                <div className="mt-6 pt-4 border-t border-gray-200 flex justify-between">
                  <button className="text-red-600 hover:text-red-800 text-sm font-medium flex items-center">
                    <Trash2 className="h-4 w-4 mr-1" />
                    Delete
                  </button>
                  <div className="flex space-x-3">
                    <button className="px-3 py-1 text-sm border border-gray-300 rounded text-gray-700 hover:bg-gray-50 flex items-center">
                      <Bell className="h-4 w-4 mr-1" />
                      Reminder
                    </button>
                    <button className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center">
                      <Edit className="h-4 w-4 mr-1" />
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            ) : isCreatingMeeting ? (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">Create New Event</h3>
                  <button
                    onClick={() => setIsCreatingMeeting(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                
                <form className="space-y-4">
                  {/* Basic Details */}
                  <div>
                    <label htmlFor="event-title" className="block text-sm font-medium text-gray-700">
                      Title*
                    </label>
                    <input
                      id="event-title"
                      type="text"
                      value={newMeeting.title}
                      onChange={(e) => setNewMeeting({...newMeeting, title: e.target.value})}
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      placeholder="Meeting title"
                      required
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="event-date" className="block text-sm font-medium text-gray-700">
                        Date*
                      </label>
                      <input
                        id="event-date"
                        type="date"
                        value={newMeeting.date?.toISOString().split('T')[0]}
                        onChange={(e) => setNewMeeting({...newMeeting, date: new Date(e.target.value)})}
                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="event-time" className="block text-sm font-medium text-gray-700">
                        Time*
                      </label>
                      <input
                        id="event-time"
                        type="text"
                        value={newMeeting.time}
                        onChange={(e) => setNewMeeting({...newMeeting, time: e.target.value})}
                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        placeholder="10:00 AM - 11:00 AM EST"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="event-duration" className="block text-sm font-medium text-gray-700">
                        Duration
                      </label>
                      <input
                        id="event-duration"
                        type="text"
                        value={newMeeting.duration}
                        onChange={(e) => setNewMeeting({...newMeeting, duration: e.target.value})}
                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        placeholder="1 hour"
                      />
                    </div>
                    <div>
                      <label htmlFor="event-type" className="block text-sm font-medium text-gray-700">
                        Meeting Type
                      </label>
                      <select
                        id="event-type"
                        value={newMeeting.type}
                        onChange={(e) => setNewMeeting({...newMeeting, type: e.target.value as MeetingType})}
                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      >
                        <option value="video">Video Conference</option>
                        <option value="phone">Phone Call</option>
                        <option value="in-person">In-Person</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="event-category" className="block text-sm font-medium text-gray-700">
                        Category
                      </label>
                      <select
                        id="event-category"
                        value={newMeeting.category}
                        onChange={(e) => setNewMeeting({...newMeeting, category: e.target.value as Meeting['category']})}
                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      >
                        <option value="work">Work</option>
                        <option value="personal">Personal</option>
                        <option value="goal">Goal</option>
                      </select>
                    </div>
                  </div>
                  
                  {newMeeting.type === 'video' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="meeting-url" className="block text-sm font-medium text-gray-700">
                          Meeting URL
                        </label>
                        <input
                          id="meeting-url"
                          type="url"
                          value={newMeeting.meetingUrl || ''}
                          onChange={(e) => setNewMeeting({...newMeeting, meetingUrl: e.target.value})}
                          className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                          placeholder="https://meet.google.com/..."
                        />
                      </div>
                      <div>
                        <label htmlFor="meeting-id" className="block text-sm font-medium text-gray-700">
                          Meeting ID
                        </label>
                        <input
                          id="meeting-id"
                          type="text"
                          value={newMeeting.meetingId || ''}
                          onChange={(e) => setNewMeeting({...newMeeting, meetingId: e.target.value})}
                          className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                          placeholder="123 456 789"
                        />
                      </div>
                    </div>
                  )}
                  
                  {(newMeeting.type === 'in-person' || newMeeting.type === 'video') && (
                    <div>
                      <label htmlFor="meeting-location" className="block text-sm font-medium text-gray-700">
                        {newMeeting.type === 'in-person' ? 'Location' : 'Virtual Location'}
                      </label>
                      <input
                        id="meeting-location"
                        type="text"
                        value={newMeeting.location || ''}
                        onChange={(e) => setNewMeeting({...newMeeting, location: e.target.value})}
                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        placeholder={newMeeting.type === 'in-person' ? 'Office, Room 123' : 'Zoom, Google Meet, etc.'}
                      />
                    </div>
                  )}
                  
                  <div>
                    <label htmlFor="meeting-description" className="block text-sm font-medium text-gray-700">
                      Description
                    </label>
                    <textarea
                      id="meeting-description"
                      value={newMeeting.description || ''}
                      onChange={(e) => setNewMeeting({...newMeeting, description: e.target.value})}
                      rows={3}
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      placeholder="Meeting description or agenda"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="reminder-time" className="block text-sm font-medium text-gray-700">
                        Reminder Time
                      </label>
                      <select
                        id="reminder-time"
                        value={newMeeting.reminderTime || 15}
                        onChange={(e) => setNewMeeting({...newMeeting, reminderTime: parseInt(e.target.value)})}
                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      >
                        <option value={5}>5 minutes before</option>
                        <option value={10}>10 minutes before</option>
                        <option value={15}>15 minutes before</option>
                        <option value={30}>30 minutes before</option>
                        <option value={60}>1 hour before</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="preparation-time" className="block text-sm font-medium text-gray-700">
                        Preparation Time
                      </label>
                      <select
                        id="preparation-time"
                        value={newMeeting.preparationTime || 30}
                        onChange={(e) => setNewMeeting({...newMeeting, preparationTime: parseInt(e.target.value)})}
                        className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      >
                        <option value={0}>No preparation time</option>
                        <option value={15}>15 minutes before</option>
                        <option value={30}>30 minutes before</option>
                        <option value={60}>1 hour before</option>
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="event-notes" className="block text-sm font-medium text-gray-700">
                      Notes
                    </label>
                    <textarea
                      id="event-notes"
                      value={newMeeting.notes || ''}
                      onChange={(e) => setNewMeeting({...newMeeting, notes: e.target.value})}
                      rows={2}
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      placeholder="Additional notes or preparation tasks"
                    />
                  </div>
                  
                  <div className="flex items-center">
                    <input
                      id="is-recurring"
                      type="checkbox"
                      checked={newMeeting.isRecurring || false}
                      onChange={(e) => setNewMeeting({...newMeeting, isRecurring: e.target.checked})}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="is-recurring" className="ml-2 block text-sm text-gray-700">
                      Recurring event
                    </label>
                  </div>
                  
                  <div className="flex justify-end space-x-3 pt-3">
                    <button
                      type="button"
                      onClick={() => setIsCreatingMeeting(false)}
                      className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={createMeeting}
                      className="px-4 py-2 border border-transparent rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
                    >
                      Create Event
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No meeting selected</h3>
                <p className="text-gray-500">Select a meeting from the calendar to view details</p>
              </div>
            )}
            
            {/* Quick Help Box */}
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <div className="flex">
                <AlertCircle className="h-6 w-6 text-blue-600 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-blue-900 mb-1">Quick Tips</h4>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li className="flex items-start">
                      <ArrowRight className="h-3.5 w-3.5 text-blue-600 mr-1 mt-0.5" />
                      <span>Click on any time slot to create a new event</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="h-3.5 w-3.5 text-blue-600 mr-1 mt-0.5" />
                      <span>Add preparation time to block your schedule before meetings</span>
                    </li>
                    <li className="flex items-start">
                      <ArrowRight className="h-3.5 w-3.5 text-blue-600 mr-1 mt-0.5" />
                      <span>Use category filters to focus on specific types of events</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}