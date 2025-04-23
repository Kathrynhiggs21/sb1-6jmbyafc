import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { AnxietyCenterLogo } from './logos/LogoSystem';

interface Event {
  id: string;
  title: string;
  date: Date;
  type: 'appointment' | 'group' | 'deadline' | 'reminder';
}

interface CalendarProps {
  className?: string;
  events?: Event[];
  onDateSelect?: (date: Date) => void;
}

export function HomeCalendar({ className = '', events = [], onDateSelect }: CalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const navigate = useNavigate();
  
  // Get current month and year
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  
  // Get number of days in current month
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  
  // Get the day of the week for the first day of the month (0-6, where 0 is Sunday)
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  
  // Navigation functions
  const goToPrevMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1, 1));
  };
  
  const goToNextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1, 1));
  };
  
  const goToToday = () => {
    setCurrentDate(new Date());
    setSelectedDate(new Date());
  };
  
  // Format date for display
  const formatMonthYear = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  // Handle date click
  const handleDateClick = (day: number) => {
    const selectedDate = new Date(currentYear, currentMonth, day);
    setSelectedDate(selectedDate);
    
    if (onDateSelect) {
      onDateSelect(selectedDate);
    }
  };
  
  // Check if a date has events
  const hasEvents = (day: number) => {
    const date = new Date(currentYear, currentMonth, day);
    return events.some(event => 
      event.date.getDate() === date.getDate() &&
      event.date.getMonth() === date.getMonth() &&
      event.date.getFullYear() === date.getFullYear()
    );
  };
  
  // Check if a date is today
  const isToday = (day: number) => {
    const today = new Date();
    return day === today.getDate() && 
           currentMonth === today.getMonth() && 
           currentYear === today.getFullYear();
  };
  
  // Check if a date is selected
  const isSelected = (day: number) => {
    if (!selectedDate) return false;
    return day === selectedDate.getDate() && 
           currentMonth === selectedDate.getMonth() && 
           currentYear === selectedDate.getFullYear();
  };
  
  // Get events for today or selected date
  const getEventsForSelectedDate = () => {
    const dateToCheck = selectedDate || new Date();
    return events.filter(event =>
      event.date.getDate() === dateToCheck.getDate() &&
      event.date.getMonth() === dateToCheck.getMonth() &&
      event.date.getFullYear() === dateToCheck.getFullYear()
    );
  };
  
  // Generate weekday labels
  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  // Filtered events for the selected or current date
  const filteredEvents = getEventsForSelectedDate();
  
  // Set event color based on type
  const getEventTypeColor = (type: Event['type']) => {
    switch (type) {
      case 'appointment':
        return 'bg-blue-500';
      case 'group':
        return 'bg-green-500';
      case 'deadline':
        return 'bg-orange-500';
      case 'reminder':
        return 'bg-purple-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div 
      className={`bg-white rounded-lg shadow-sm overflow-hidden ${className}`}
      style={{ 
        maxWidth: '300px', 
        maxHeight: '400px',
        width: '100%' 
      }}
    >
      {/* Calendar Header */}
      <div className="p-4 border-b border-gray-200 flex justify-between items-center">
        <div className="flex items-center">
          <AnxietyCenterLogo size="small" variant="color" type="icon" className="h-6 w-6" />
          <h2 className="ml-2 text-sm font-semibold text-gray-900">Calendar</h2>
        </div>
        <div className="text-sm font-medium text-gray-800">{formatMonthYear(currentDate)}</div>
      </div>
      
      {/* Navigation */}
      <div className="flex justify-between items-center px-4 py-2 bg-gray-50">
        <button 
          onClick={goToPrevMonth} 
          aria-label="Previous month"
          className="p-1 rounded-full hover:bg-blue-100 hover:bg-opacity-15 transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <ChevronLeft className="h-4 w-4 text-gray-600" />
        </button>
        <button 
          onClick={goToToday}
          aria-label="Go to today"
          className="px-2 py-1 text-xs bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Today
        </button>
        <button 
          onClick={goToNextMonth} 
          aria-label="Next month"
          className="p-1 rounded-full hover:bg-blue-100 hover:bg-opacity-15 transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <ChevronRight className="h-4 w-4 text-gray-600" />
        </button>
      </div>
      
      {/* Calendar Grid */}
      <div className="p-2">
        {/* Weekday headers */}
        <div className="grid grid-cols-7 gap-1 mb-1">
          {weekdays.map((day, index) => (
            <div 
              key={index}
              className="text-center py-1 text-xs font-medium text-gray-500"
              aria-label={`Day of week: ${day}`}
            >
              {day}
            </div>
          ))}
        </div>
        
        {/* Calendar days */}
        <div className="grid grid-cols-7 gap-1">
          {/* Placeholder cells for days before the start of the month */}
          {Array.from({ length: firstDayOfMonth }).map((_, index) => (
            <div key={`empty-${index}`} className="p-2.5 rounded-md" />
          ))}
          
          {/* Actual days of the month */}
          {Array.from({ length: daysInMonth }).map((_, index) => {
            const day = index + 1;
            const dayHasEvents = hasEvents(day);
            const dayIsToday = isToday(day);
            const dayIsSelected = isSelected(day);
            
            return (
              <button
                key={`day-${day}`}
                onClick={() => handleDateClick(day)}
                className={`h-9 flex flex-col items-center justify-center rounded-md p-2.5 relative transition-colors duration-200 ease-in-out
                  ${dayIsToday ? 'bg-blue-100 font-medium text-blue-800' : ''}
                  ${dayIsSelected ? 'bg-blue-600 text-white' : 'hover:bg-blue-100 hover:bg-opacity-15'}
                  focus:outline-none focus:ring-2 focus:ring-offset-0 focus:ring-blue-500
                `}
                aria-label={`${day} ${formatMonthYear(new Date(currentYear, currentMonth, day))}`}
                aria-selected={dayIsSelected}
                aria-current={dayIsToday ? 'date' : undefined}
              >
                <span className="text-xs">{day}</span>
                {dayHasEvents && (
                  <span
                    className={`absolute bottom-1 h-1 w-1 rounded-full ${
                      dayIsSelected ? 'bg-white' : 'bg-blue-600'
                    }`}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
      
      {/* Events List */}
      <div className="border-t border-gray-200 p-4 overflow-y-auto" style={{ maxHeight: '120px' }}>
        <h3 className="text-xs font-medium text-gray-700 mb-2">
          {selectedDate ? (
            selectedDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
          ) : (
            'Today\'s Events'
          )}
        </h3>
        
        {filteredEvents.length > 0 ? (
          <ul className="space-y-1">
            {filteredEvents.map(event => (
              <li 
                key={event.id} 
                className="flex items-center text-xs py-1"
              >
                <span 
                  className={`h-2 w-2 rounded-full mr-2 flex-shrink-0 ${getEventTypeColor(event.type)}`}
                  aria-hidden="true"
                />
                <span className="truncate">{event.title}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-gray-500">No events scheduled</p>
        )}
        
        <button 
          onClick={() => navigate('/calendar')}
          className="mt-2 text-xs text-blue-600 hover:text-blue-800 inline-flex items-center"
        >
          <CalendarIcon className="h-3 w-3 mr-1" />
          View full calendar
        </button>
      </div>
    </div>
  );
}