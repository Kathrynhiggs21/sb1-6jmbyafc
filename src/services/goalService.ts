import { v4 as uuidv4 } from 'uuid';

export interface GoalMilestone {
  id: string;
  goalId: string;
  title: string;
  description: string;
  dueDate: Date;
  completed: boolean;
}

export interface SmartGoal {
  id: string;
  title: string;
  specific: string;
  measurable: string;
  achievable: string;
  relevant: string;
  timebound: string;
  progress: number;
  createdAt: Date;
  updatedAt: Date;
  milestones: GoalMilestone[];
  calendar: {
    addToCalendar: boolean;
    reminderFrequency?: 'daily' | 'weekly' | 'monthly';
    endDate?: Date;
  };
}

// In-memory storage for goals (would be replaced with Supabase in production)
let goals: SmartGoal[] = [];

export const goalService = {
  // Create a new goal
  createGoal: (goal: Omit<SmartGoal, 'id' | 'createdAt' | 'updatedAt'>): SmartGoal => {
    const newGoal: SmartGoal = {
      ...goal,
      id: uuidv4(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    goals.push(newGoal);
    return newGoal;
  },
  
  // Get all goals
  getGoals: (): SmartGoal[] => {
    return goals;
  },
  
  // Get a specific goal by ID
  getGoalById: (id: string): SmartGoal | undefined => {
    return goals.find(goal => goal.id === id);
  },
  
  // Update a goal
  updateGoal: (id: string, updates: Partial<SmartGoal>): SmartGoal | undefined => {
    const index = goals.findIndex(goal => goal.id === id);
    if (index === -1) return undefined;
    
    goals[index] = {
      ...goals[index],
      ...updates,
      updatedAt: new Date()
    };
    
    return goals[index];
  },
  
  // Delete a goal
  deleteGoal: (id: string): boolean => {
    const initialLength = goals.length;
    goals = goals.filter(goal => goal.id !== id);
    return goals.length !== initialLength;
  },
  
  // Create a milestone for a goal
  createMilestone: (goalId: string, milestone: Omit<GoalMilestone, 'id' | 'goalId'>): GoalMilestone | undefined => {
    const goal = goals.find(g => g.id === goalId);
    if (!goal) return undefined;
    
    const newMilestone: GoalMilestone = {
      ...milestone,
      id: uuidv4(),
      goalId
    };
    
    goal.milestones.push(newMilestone);
    goal.updatedAt = new Date();
    
    return newMilestone;
  },
  
  // Update a milestone
  updateMilestone: (milestoneId: string, updates: Partial<GoalMilestone>): GoalMilestone | undefined => {
    let updatedMilestone: GoalMilestone | undefined;
    
    goals = goals.map(goal => {
      const milestoneIndex = goal.milestones.findIndex(m => m.id === milestoneId);
      if (milestoneIndex !== -1) {
        goal.milestones[milestoneIndex] = {
          ...goal.milestones[milestoneIndex],
          ...updates
        };
        updatedMilestone = goal.milestones[milestoneIndex];
        goal.updatedAt = new Date();
      }
      return goal;
    });
    
    return updatedMilestone;
  },
  
  // Delete a milestone
  deleteMilestone: (milestoneId: string): boolean => {
    let deleted = false;
    
    goals = goals.map(goal => {
      const initialLength = goal.milestones.length;
      goal.milestones = goal.milestones.filter(m => m.id !== milestoneId);
      
      if (goal.milestones.length !== initialLength) {
        deleted = true;
        goal.updatedAt = new Date();
      }
      
      return goal;
    });
    
    return deleted;
  },
  
  // Initialize with sample data
  initialize: () => {
    if (goals.length === 0) {
      goals = [
        {
          id: uuidv4(),
          title: 'Daily Mindfulness Practice',
          specific: 'Practice mindfulness meditation daily',
          measurable: '10 minutes each morning',
          achievable: 'Start with guided meditation apps',
          relevant: 'Improve focus and reduce anxiety',
          timebound: 'Establish habit within 30 days',
          progress: 60,
          createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
          updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
          milestones: [
            {
              id: uuidv4(),
              goalId: 'placeholder', // Will be updated
              title: 'First week completion',
              description: 'Complete 7 consecutive days of practice',
              dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
              completed: false
            },
            {
              id: uuidv4(),
              goalId: 'placeholder', // Will be updated
              title: 'Practice variation',
              description: 'Try at least 3 different meditation techniques',
              dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
              completed: false
            }
          ],
          calendar: {
            addToCalendar: true,
            reminderFrequency: 'daily',
            endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
          }
        }
      ];
      
      // Update milestone goalIds
      goals[0].milestones.forEach(milestone => {
        milestone.goalId = goals[0].id;
      });
    }
  }
};

// Initialize the service with sample data
goalService.initialize();