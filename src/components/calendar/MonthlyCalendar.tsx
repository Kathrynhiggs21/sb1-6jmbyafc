import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Plus, Search, Calendar as CalendarIcon, Filter, Clock, MapPin, X, Edit, Trash2 } from 'lucide-react';
import CalendarHeader from './CalendarHeader';
import DayCell from './DayCell';
import EventModal from './EventModal';
import { Event, EventCategory } from '../../types/calendar';

export function MonthlyCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [showEventModal, setShowEventModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const calendarRef = useRef<HTMLDivElement>(null);

  // Load events (simulating API call)
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setIsLoading(true);
        // In a real app, this would be an API call
        await new Promise(resolve => setTimeout(resolve, 600));
        
        // Mock data
        const mockEvents: Event[] = [
          {
            id: '1',
            title: 'Team Meeting',
            start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 10, 10, 0),
            end: new Date(currentDate.getFullYear(), currentDate.getMonth(), 10, 11, 30),
            category: 'work',
            description: 'Weekly team sync to discuss project progress',
            location: 'Conference Room A'
          },
          {
            id: '2',
            title: 'Doctor Appointment',
            start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 15, 14, 0),
            end: new Date(currentDate.getFullYear(), currentDate.getMonth(), 15, 15, 0),
            category: 'personal',
            description: 'Annual physical check-up',
            location: 'Health Clinic'
          },
          {
            id: '3',
            title: 'Project Deadline',
            start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 25, 0, 0),
            end: new Date(currentDate.getFullYear(), currentDate.getMonth(), 25, 23, 59),
            category: 'important',
            description: 'Final submission for Q2 project',
            allDay: true
          },
          {
            id: '4',
            title: 'Lunch with Alex',
            start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 18, 12, 0),
            end: new Date(currentDate.getFullYear(), currentDate.getMonth(), 18, 13, 0),
            category: 'personal',
            description: 'Catch up lunch at the new restaurant',
            location: 'Bistro Downtown'
          },
          {
            id: '5',
            title: 'Conference Call',
            start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 10, 15, 0),
            end: new Date(currentDate.getFullYear(), currentDate.getMonth(), 10, 16, 0),
            category: 'work',
            description: 'Client update call',
            location: 'Virtual - Zoom'
          },
          {
            id: '6', 
            title: 'Gym Session',
            start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 12, 7, 0),
            end: new Date(currentDate.getFullYear(), currentDate.getMonth(), 12, 8, 30),
            category: 'personal',
            description: 'Morning workout routine',
            location: 'City Fitness Center'
          },
          {
            id: '7',
            title: 'Budget Review',
            start: new Date(currentDate.getFullYear(), currentDate.getMonth(), 20, 9, 0),
            end: new Date(currentDate.getFullYear(), currentDate.getMonth(), 20, 10, 30),
            category: 'important',
            description: 'Quarterly budget review meeting',
            location: 'Finance Department'
          }
        ];
        
        setEvents(mockEvents);
        setError(null);
      } catch (error) {
        console.error('Error fetching events:', error);
        setError('Failed to load calendar events. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchEvents();
  }, [currentDate.getMonth(), currentDate.getFullYear()]);
  
  // Navigate to previous month
  const goToPreviousMonth = () => {
    setCurrentDate(prevDate => {
      const newDate = new Date(prevDate);
      newDate.setMonth(prevDate.getMonth() - 1);
      return newDate;
    });
  };
  
  // Navigate to next month
  const goToNextMonth = () => {
    setCurrentDate(prevDate => {
      const newDate = new Date(prevDate);
      newDate.setMonth(prevDate.getMonth() + 1);
      return newDate;
    });
  };
  
  // Navigate to today
  const goToToday = () => {
    setCurrentDate(new Date());
  };
  
  // Handle day click
  const handleDayClick = (date: Date) => {
    setSelectedDate(date);
  };
  
  // Open event modal
  const openAddEventModal = (date?: Date) => {
    setSelectedEvent(null);
    setSelectedDate(date || new Date());
    setShowEventModal(true);
  };
  
  // Open edit event modal
  const openEditEventModal = (event: Event) => {
    setSelectedEvent(event);
    setShowEventModal(true);
  };
  
  // Close event modal
  const closeEventModal = () => {
    setShowEventModal(false);
  };
  
  // Handle event creation
  const handleCreateEvent = (event: Omit<Event, 'id'>) => {
    const newEvent: Event = {
      ...event,
      id: Math.random().toString(36).substring(2, 11), // Simple random ID
    };
    
    setEvents(prevEvents => [...prevEvents, newEvent]);
    closeEventModal();
  };
  
  // Handle event update
  const handleUpdateEvent = (updatedEvent: Event) => {
    setEvents(prevEvents => 
      prevEvents.map(event => 
        event.id === updatedEvent.id ? updatedEvent : event
      )
    );
    closeEventModal();
  };
  
  // Handle event deletion
  const handleDeleteEvent = (eventId: string) => {
    setEvents(prevEvents => prevEvents.filter(event => event.id !== eventId));
    closeEventModal();
  };
  
  // Filter events for search
  const filteredEvents = searchQuery 
    ? events.filter(event => 
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (event.description && event.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (event.location && event.location.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : events;
  
  // Generate calendar grid data
  const generateCalendarData = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    // First day of the month
    const firstDayOfMonth = new Date(year, month, 1);
    
    // Last day of the month
    const lastDayOfMonth = new Date(year, month + 1, 0);
    
    // Day of the week for the first day (0 = Sunday, 6 = Saturday)
    const firstDayOfWeek = firstDayOfMonth.getDay();
    
    // Total days in the month
    const daysInMonth = lastDayOfMonth.getDate();
    
    // Previous month's last day
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    
    // Calculate days from previous month to display
    const prevMonthDays = [];
    for (let i = 0; i < firstDayOfWeek; i++) {
      const day = prevMonthLastDay - firstDayOfWeek + i + 1;
      const date = new Date(year, month - 1, day);
      prevMonthDays.push({
        date,
        day,
        isPrevMonth: true,
        isToday: false,
        isSelected: selectedDate ? isSameDate(date, selectedDate) : false
      });
    }
    
    // Calculate days in current month
    const currentMonthDays = [];
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const isToday = isSameDate(date, new Date());
      currentMonthDays.push({
        date,
        day,
        isPrevMonth: false,
        isNextMonth: false,
        isToday,
        isSelected: selectedDate ? isSameDate(date, selectedDate) : false
      });
    }
    
    // Calculate days from next month to display
    const nextMonthDays = [];
    const totalDaysDisplayed = prevMonthDays.length + currentMonthDays.length;
    const remainingCells = 42 - totalDaysDisplayed; // 6 rows of 7 days
    
    for (let day = 1; day <= remainingCells; day++) {
      const date = new Date(year, month + 1, day);
      nextMonthDays.push({
        date,
        day,
        isNextMonth: true,
        isToday: false,
        isSelected: selectedDate ? isSameDate(date, selectedDate) : false
      });
    }
    
    // Combine all days
    return [...prevMonthDays, ...currentMonthDays, ...nextMonthDays];
  };
  
  // Helper to check if two dates are the same day
  const isSameDate = (date1: Date, date2: Date) => {
    return (
      date1.getFullYear() === date2.getFullYear() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getDate() === date2.getDate()
    );
  };
  
  // Get events for a specific date
  const getEventsForDate = (date: Date) => {
    return filteredEvents.filter(event => 
      isSameDate(event.start, date)
    );
  };
  
  // Format date for display in the header
  const formatMonthYear = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric'
    });
  };
  
  // Get day of week labels
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  // Generate calendar data
  const calendarDays = generateCalendarData();
  
  // Group events by date for the search results
  const groupEventsByDate = (events: Event[]) => {
    const grouped: Record<string, Event[]> = {};
    
    events.forEach(event => {
      const dateKey = event.start.toISOString().split('T')[0];
      if (!grouped[dateKey]) {
        grouped[dateKey] = [];
      }
      grouped[dateKey].push(event);
    });
    
    return Object.entries(grouped).sort(([dateA], [dateB]) => 
      new Date(dateA).getTime() - new Date(dateB).getTime()
    );
  };
  
  const groupedSearchResults = searchQuery ? groupEventsByDate(filteredEvents) : [];
  
  // Generate URL for calendar navigation
  const getCalendarUrl = (year: number, month: number) => {
    return `/calendar/${year}/${month + 1}`;
  };

  return (
    <div className="bg-[#FFFFFF] min-h-screen" style={{ fontFamily: 'Inter, Roboto, sans-serif' }}>
      <div className="max-w-[1200px] mx-auto px-6 py-8">
        {/* Skip link for keyboard users */}
        <a 
          href="#calendar-grid"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:px-4 focus:py-2 focus:bg-[#1B2838] focus:text-white focus:rounded-md"
        >
          Skip to calendar
        </a>
        
        {/* Calendar Header */}
        <CalendarHeader 
          currentDate={currentDate}
          onPreviousMonth={goToPreviousMonth}
          onNextMonth={goToNextMonth}
          onToday={goToToday}
          onSearchChange={setSearchQuery}
          searchQuery={searchQuery}
        />
        
        {/* Error display */}
        {error && (
          <div className="bg-red-100 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-6" role="alert">
            <div className="flex">
              <div className="py-1"><X className="h-5 w-5 text-red-500 mr-2" /></div>
              <div>
                <p className="font-medium">{error}</p>
                <p className="text-sm">Please try refreshing the page or come back later.</p>
              </div>
            </div>
          </div>
        )}
        
        {/* Loading state */}
        {isLoading ? (
          <div className="flex justify-center items-center h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#1B2838]"></div>
          </div>
        ) : (
          <>
            {/* Search results view */}
            {searchQuery && filteredEvents.length > 0 && (
              <div className="mb-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold text-[#333333]">
                    Search Results for "{searchQuery}"
                  </h2>
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="text-sm text-[#1B2838] flex items-center hover:underline"
                  >
                    <X className="h-4 w-4 mr-1" />
                    Clear Search
                  </button>
                </div>
                
                <div className="space-y-4">
                  {groupedSearchResults.map(([dateStr, dateEvents]) => {
                    const date = new Date(dateStr);
                    return (
                      <div key={dateStr} className="bg-white rounded-lg shadow-md overflow-hidden transition-all duration-200">
                        <div className="bg-[#1B2838] text-white px-4 py-2">
                          <h3 className="font-medium">
                            {date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                          </h3>
                        </div>
                        <div className="divide-y divide-gray-200">
                          {dateEvents.map(event => (
                            <div 
                              key={event.id} 
                              className="p-4 hover:bg-[#E5E5E5]/30 cursor-pointer"
                              onClick={() => openEditEventModal(event)}
                            >
                              <div className="flex justify-between items-start">
                                <div>
                                  <div className="flex items-center">
                                    <div className={`w-3 h-3 rounded-full mr-2 ${
                                      event.category === 'work' ? 'bg-[#1B2838]' :
                                      event.category === 'personal' ? 'bg-[#4CAF50]' :
                                      event.category === 'important' ? 'bg-[#F44336]' : 
                                      'bg-[#9E9E9E]'
                                    }`}></div>
                                    <h4 className="font-medium text-[#333333]">{event.title}</h4>
                                  </div>
                                  {!event.allDay && (
                                    <div className="text-sm text-[#666666] mt-1 flex items-center">
                                      <Clock className="h-3.5 w-3.5 mr-1" />
                                      {event.start.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })} - 
                                      {event.end.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                                    </div>
                                  )}
                                  {event.location && (
                                    <div className="text-sm text-[#666666] mt-1 flex items-center">
                                      <MapPin className="h-3.5 w-3.5 mr-1" />
                                      {event.location}
                                    </div>
                                  )}
                                </div>
                                <div className="flex space-x-1">
                                  <button className="p-1 text-[#666666] hover:text-[#1B2838] rounded-full">
                                    <Edit className="h-4 w-4" />
                                  </button>
                                  <button 
                                    className="p-1 text-[#666666] hover:text-[#F44336] rounded-full"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleDeleteEvent(event.id);
                                    }}
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
            
            {/* No results message */}
            {searchQuery && filteredEvents.length === 0 && (
              <div className="bg-white rounded-lg shadow-md p-8 text-center mb-6">
                <CalendarIcon className="h-12 w-12 text-[#666666] mx-auto mb-3" />
                <h2 className="text-xl font-medium text-[#333333] mb-2">No events found</h2>
                <p className="text-[#666666]">
                  No events match your search for "{searchQuery}". Try different keywords or clear your search.
                </p>
              </div>
            )}
            
            {/* Calendar Grid */}
            {(!searchQuery || !filteredEvents.length) && (
              <div 
                ref={calendarRef}
                className="bg-white rounded-lg shadow-md overflow-hidden mb-6"
                id="calendar-grid"
                role="grid"
                aria-label={`${formatMonthYear(currentDate)} Calendar`}
              >
                {/* Weekday headers */}
                <div 
                  className="grid grid-cols-7 bg-[#1B2838] text-white" 
                  role="row"
                >
                  {weekdays.map((day, index) => (
                    <div 
                      key={day} 
                      className="py-2 text-center font-medium"
                      role="columnheader"
                      aria-label={day}
                    >
                      {day}
                    </div>
                  ))}
                </div>
                
                {/* Calendar days */}
                <div className="grid grid-cols-7 bg-white">
                  {calendarDays.map((day, index) => (
                    <DayCell 
                      key={index}
                      date={day.date}
                      day={day.day}
                      events={getEventsForDate(day.date)}
                      isToday={day.isToday}
                      isSelected={day.isSelected}
                      isOtherMonth={day.isPrevMonth || day.isNextMonth}
                      onDateClick={handleDayClick}
                      onEventClick={openEditEventModal}
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        )}
        
        {/* Add Event Button */}
        <button
          className="fixed bottom-6 right-6 w-14 h-14 bg-[#1B2838] text-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#2A3F5A] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#1B2838] focus:ring-offset-2"
          onClick={() => openAddEventModal(selectedDate || undefined)}
          aria-label="Add new event"
        >
          <Plus className="h-6 w-6" />
        </button>
        
        {/* Event Modal */}
        {showEventModal && (
          <EventModal
            event={selectedEvent}
            selectedDate={selectedDate}
            onClose={closeEventModal}
            onCreate={handleCreateEvent}
            onUpdate={handleUpdateEvent}
            onDelete={handleDeleteEvent}
          />
        )}
        
        {/* Calendar Key/Legend */}
        <div className="bg-white rounded-lg shadow-md p-4 mt-6">
          <h3 className="font-medium text-[#333333] mb-3">Calendar Legend</h3>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center">
              <div className="w-4 h-4 rounded-full bg-[#1B2838] mr-2"></div>
              <span className="text-sm text-[#666666]">Work</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 rounded-full bg-[#4CAF50] mr-2"></div>
              <span className="text-sm text-[#666666]">Personal</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 rounded-full bg-[#F44336] mr-2"></div>
              <span className="text-sm text-[#666666]">Important</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 rounded-full bg-[#9E9E9E] mr-2"></div>
              <span className="text-sm text-[#666666]">Other</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MonthlyCalendar;