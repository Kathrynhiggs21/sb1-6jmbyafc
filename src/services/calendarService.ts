import { v4 as uuidv4 } from 'uuid';
import { SmartGoal, GoalMilestone } from './goalService';

export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  date: Date;
  startTime?: string;
  endTime?: string;
  type: 'meeting' | 'goal' | 'milestone' | 'reminder';
  location?: string;
  allDay: boolean;
  source?: {
    type: 'goal' | 'milestone';
    id: string;
  };
  recurrence?: {
    frequency: 'daily' | 'weekly' | 'monthly';
    endDate?: Date;
  };
}

// In-memory storage for calendar events
let events: CalendarEvent[] = [
  {
    id: uuidv4(),
    title: 'DBT Skills Group',
    description: 'Weekly DBT skills group focusing on mindfulness and distress tolerance.',
    date: new Date(new Date().getFullYear(), new Date().getMonth(), 10),
    startTime: '2:00 PM',
    endTime: '3:30 PM',
    type: 'meeting',
    location: 'Video Conference',
    allDay: false
  },
  {
    id: uuidv4(),
    title: 'ERP Workshop',
    description: 'Exposure and Response Prevention techniques for anxiety management.',
    date: new Date(new Date().getFullYear(), new Date().getMonth(), 15),
    startTime: '2:00 PM',
    endTime: '3:30 PM',
    type: 'meeting',
    location: 'Video Conference',
    allDay: false
  },
  {
    id: uuidv4(),
    title: 'Mindfulness Practice',
    description: 'Group mindfulness practice session with guided meditation.',
    date: new Date(new Date().getFullYear(), new Date().getMonth(), 20),
    startTime: '2:00 PM',
    endTime: '3:30 PM',
    type: 'meeting',
    location: 'Video Conference',
    allDay: false
  },
  {
    id: uuidv4(),
    title: 'Individual Therapy Session',
    description: 'Weekly individual therapy session.',
    date: new Date(new Date().getFullYear(), new Date().getMonth(), 22),
    startTime: '1:00 PM',
    endTime: '2:00 PM',
    type: 'meeting',
    location: 'Video Conference',
    allDay: false
  }
];

export const calendarService = {
  // Get all events
  getEvents: (): CalendarEvent[] => {
    return events;
  },
  
  // Get events for a specific date
  getEventsForDate: (date: Date): CalendarEvent[] => {
    return events.filter(event => 
      event.date.getDate() === date.getDate() &&
      event.date.getMonth() === date.getMonth() &&
      event.date.getFullYear() === date.getFullYear()
    );
  },
  
  // Get events for a specific month
  getEventsForMonth: (year: number, month: number): CalendarEvent[] => {
    return events.filter(event => 
      event.date.getMonth() === month &&
      event.date.getFullYear() === year
    );
  },
  
  // Add a goal to the calendar
  addGoalToCalendar: (goal: SmartGoal): CalendarEvent[] => {
    const newEvents: CalendarEvent[] = [];
    
    // Create main goal event on start date (today)
    const mainEvent: CalendarEvent = {
      id: uuidv4(),
      title: `Goal: ${goal.title}`,
      description: `${goal.specific}\n${goal.measurable}\n${goal.achievable}\n${goal.relevant}\n${goal.timebound}`,
      date: new Date(),
      type: 'goal',
      allDay: true,
      source: {
        type: 'goal',
        id: goal.id
      }
    };
    
    newEvents.push(mainEvent);
    
    // Add recurring reminders if specified
    if (goal.calendar.addToCalendar && goal.calendar.reminderFrequency) {
      const reminderEvent: CalendarEvent = {
        id: uuidv4(),
        title: `Reminder: ${goal.title}`,
        description: `Daily progress check for your SMART goal: ${goal.title}`,
        date: new Date(), // Start today
        type: 'reminder',
        allDay: true,
        source: {
          type: 'goal',
          id: goal.id
        },
        recurrence: {
          frequency: goal.calendar.reminderFrequency,
          endDate: goal.calendar.endDate
        }
      };
      
      newEvents.push(reminderEvent);
    }
    
    // Add milestones to calendar
    goal.milestones.forEach(milestone => {
      const milestoneEvent: CalendarEvent = {
        id: uuidv4(),
        title: `Milestone: ${milestone.title}`,
        description: milestone.description,
        date: milestone.dueDate,
        type: 'milestone',
        allDay: true,
        source: {
          type: 'milestone',
          id: milestone.id
        }
      };
      
      newEvents.push(milestoneEvent);
    });
    
    // Add events to calendar
    events = [...events, ...newEvents];
    
    return newEvents;
  },
  
  // Add a milestone to the calendar
  addMilestoneToCalendar: (milestone: GoalMilestone): CalendarEvent => {
    const milestoneEvent: CalendarEvent = {
      id: uuidv4(),
      title: `Milestone: ${milestone.title}`,
      description: milestone.description,
      date: milestone.dueDate,
      type: 'milestone',
      allDay: true,
      source: {
        type: 'milestone',
        id: milestone.id
      }
    };
    
    events.push(milestoneEvent);
    
    return milestoneEvent;
  },
  
  // Update events for a goal
  updateGoalEvents: (goal: SmartGoal): CalendarEvent[] => {
    // Remove existing events for this goal
    events = events.filter(event => 
      !(event.source && event.source.type === 'goal' && event.source.id === goal.id)
    );
    
    // Add updated events
    return calendarService.addGoalToCalendar(goal);
  },
  
  // Update a milestone event
  updateMilestoneEvent: (milestone: GoalMilestone): CalendarEvent | undefined => {
    // Find the event for this milestone
    const index = events.findIndex(event => 
      event.source && event.source.type === 'milestone' && event.source.id === milestone.id
    );
    
    if (index === -1) {
      // Milestone not in calendar yet, add it
      return calendarService.addMilestoneToCalendar(milestone);
    }
    
    // Update the existing event
    events[index] = {
      ...events[index],
      title: `Milestone: ${milestone.title}`,
      description: milestone.description,
      date: milestone.dueDate
    };
    
    return events[index];
  },
  
  // Delete events for a goal
  deleteGoalEvents: (goalId: string): number => {
    const initialLength = events.length;
    
    events = events.filter(event => 
      !(event.source && 
        ((event.source.type === 'goal' && event.source.id === goalId) ||
         (event.source.type === 'milestone' && event.source.id.includes(goalId))))
    );
    
    return initialLength - events.length;
  },
  
  // Add a generic event to the calendar
  addEvent: (event: Omit<CalendarEvent, 'id'>): CalendarEvent => {
    const newEvent: CalendarEvent = {
      ...event,
      id: uuidv4()
    };
    
    events.push(newEvent);
    
    return newEvent;
  }
};