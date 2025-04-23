import React, { useState, useEffect } from 'react';
import { Sparkles, Target, Calendar, ChevronRight, ChevronLeft, PlusCircle, CheckCircle, Trash2, Edit2, ChevronDown, Clock, Bell, ArrowRight, Calendar as CalendarIcon, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';

// Types
interface SMARTGoal {
  title: string;
  specific: string;
  measurable: string;
  achievable: string;
  relevant: string;
  timebound: string;
}

interface Milestone {
  id: string;
  title: string;
  description: string;
  dueDate: Date;
  completed: boolean;
}

interface Goal {
  id: string;
  title: string;
  description: string;
  category: 'health' | 'mental' | 'career' | 'personal' | 'other';
  specific: string;
  measurable: string;
  achievable: string;
  relevant: string;
  timebound: string;
  progress: number;
  startDate: Date;
  dueDate: Date;
  milestones: Milestone[];
  isAddedToCalendar: boolean;
  reminderFrequency?: 'daily' | 'weekly' | 'monthly';
}

interface GoalSuggestion {
  suggestion: SMARTGoal;
  alternatives: SMARTGoal[];
}

export function SmartGoals() {
  const navigate = useNavigate();
  const [goals, setGoals] = useState<Goal[]>([]);
  const [isCreatingGoal, setIsCreatingGoal] = useState(false);
  const [isEditingGoal, setIsEditingGoal] = useState<string | null>(null);
  const [userInput, setUserInput] = useState('');
  const [suggestion, setSuggestion] = useState<GoalSuggestion | null>(null);
  const [selectedSuggestion, setSelectedSuggestion] = useState<SMARTGoal | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
  const [isAddingMilestone, setIsAddingMilestone] = useState(false);
  const [newMilestone, setNewMilestone] = useState({
    title: '',
    description: '',
    dueDate: new Date(),
  });
  const [calendarSettings, setCalendarSettings] = useState({
    showCalendar: false,
    reminderFrequency: 'weekly' as 'daily' | 'weekly' | 'monthly',
    addPreparationTime: true,
    enableNotifications: true,
  });
  
  // Mock initial data
  useEffect(() => {
    // This would be replaced with a Supabase fetch in production
    const initialGoals: Goal[] = [
      {
        id: '1',
        title: 'Daily Mindfulness Practice',
        description: 'Establish a consistent mindfulness routine',
        category: 'mental',
        specific: 'Practice mindfulness meditation daily',
        measurable: '10 minutes each morning',
        achievable: 'Start with guided meditation apps',
        relevant: 'Improve focus and reduce anxiety',
        timebound: 'Establish habit within 30 days',
        progress: 65,
        startDate: new Date(2025, 1, 1),
        dueDate: new Date(2025, 2, 1),
        milestones: [
          {
            id: '1-1',
            title: 'First week completion',
            description: 'Complete 7 consecutive days of practice',
            dueDate: new Date(2025, 1, 7),
            completed: true
          },
          {
            id: '1-2',
            title: 'Try different techniques',
            description: 'Experiment with 3 different mindfulness approaches',
            dueDate: new Date(2025, 1, 15),
            completed: false
          }
        ],
        isAddedToCalendar: true,
        reminderFrequency: 'daily'
      },
      {
        id: '2',
        title: 'Reduce Social Media Usage',
        description: 'Decrease time spent on social platforms',
        category: 'mental',
        specific: 'Limit social media use to scheduled times',
        measurable: 'Maximum 30 minutes per day',
        achievable: 'Use app blockers and time trackers',
        relevant: 'Improve focus and mental wellbeing',
        timebound: 'Establish new habit within 6 weeks',
        progress: 25,
        startDate: new Date(2025, 1, 15),
        dueDate: new Date(2025, 3, 1),
        milestones: [
          {
            id: '2-1',
            title: 'Install app blocker',
            description: 'Set up time limit controls on phone',
            dueDate: new Date(2025, 1, 16),
            completed: true
          },
          {
            id: '2-2',
            title: 'Weekend digital detox',
            description: 'Complete full weekend with no social media',
            dueDate: new Date(2025, 2, 1),
            completed: false
          }
        ],
        isAddedToCalendar: true,
        reminderFrequency: 'weekly'
      }
    ];
    
    setGoals(initialGoals);
  }, []);

  // Generate SMART goal suggestions using Supabase Edge Function
  const generateGoalSuggestions = async () => {
    if (!userInput.trim()) return;
    
    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('smart-goals', {
        body: { userInput }
      });
      
      if (error) throw error;
      
      setSuggestion(data);
      setSelectedSuggestion(data.suggestion);
    } catch (error) {
      console.error('Error generating goals:', error);
      // Fallback to mockup response if Edge Function fails
      const mockResponse = {
        suggestion: {
          title: `Goal: ${userInput}`,
          specific: `Create a structured plan for ${userInput.toLowerCase()}`,
          measurable: 'Define weekly progress metrics',
          achievable: 'Break down into smaller, manageable steps',
          relevant: 'Align with personal growth and well-being goals',
          timebound: 'Achieve initial milestone within 4 weeks'
        },
        alternatives: [
          {
            title: `Goal: ${userInput}`,
            specific: `Create a structured plan for ${userInput.toLowerCase()}`,
            measurable: 'Define weekly progress metrics',
            achievable: 'Break down into smaller, manageable steps',
            relevant: 'Align with personal growth and well-being goals',
            timebound: 'Achieve initial milestone within 4 weeks'
          }
        ]
      };
      
      setSuggestion(mockResponse);
      setSelectedSuggestion(mockResponse.suggestion);
    } finally {
      setIsLoading(false);
    }
  };

  // Create a new goal
  const createGoal = () => {
    if (!selectedSuggestion) return;
    
    const newGoal: Goal = {
      id: Date.now().toString(),
      title: selectedSuggestion.title,
      description: `${selectedSuggestion.specific} ${selectedSuggestion.relevant}`.slice(0, 100),
      category: 'mental',
      specific: selectedSuggestion.specific,
      measurable: selectedSuggestion.measurable,
      achievable: selectedSuggestion.achievable,
      relevant: selectedSuggestion.relevant,
      timebound: selectedSuggestion.timebound,
      progress: 0,
      startDate: new Date(),
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      milestones: [],
      isAddedToCalendar: calendarSettings.showCalendar,
      reminderFrequency: calendarSettings.reminderFrequency
    };
    
    setGoals([...goals, newGoal]);
    setUserInput('');
    setSuggestion(null);
    setSelectedSuggestion(null);
    setIsCreatingGoal(false);
    
    // If set to add to calendar, we'd normally call a calendar service here
    if (calendarSettings.showCalendar) {
      // Here we'd implement the actual calendar addition
      console.log(`Added goal "${newGoal.title}" to calendar with ${calendarSettings.reminderFrequency} reminders`);
    }
  };

  // Add milestone to a goal
  const addMilestone = (goalId: string) => {
    if (!newMilestone.title.trim()) return;
    
    const milestone: Milestone = {
      id: `${goalId}-${Date.now()}`,
      title: newMilestone.title,
      description: newMilestone.description,
      dueDate: new Date(newMilestone.dueDate),
      completed: false
    };
    
    setGoals(goals.map(goal => 
      goal.id === goalId 
        ? { ...goal, milestones: [...goal.milestones, milestone] }
        : goal
    ));
    
    // Reset form
    setNewMilestone({
      title: '',
      description: '',
      dueDate: new Date()
    });
    
    setIsAddingMilestone(false);
  };

  // Toggle milestone completion
  const toggleMilestoneCompletion = (goalId: string, milestoneId: string) => {
    setGoals(goals.map(goal => 
      goal.id === goalId 
        ? {
            ...goal,
            milestones: goal.milestones.map(milestone => 
              milestone.id === milestoneId
                ? { ...milestone, completed: !milestone.completed }
                : milestone
            )
          }
        : goal
    ));
  };

  // Update goal progress
  const updateGoalProgress = (goalId: string, progress: number) => {
    setGoals(goals.map(goal => 
      goal.id === goalId 
        ? { ...goal, progress }
        : goal
    ));
  };

  // Add goal to calendar
  const addGoalToCalendar = (goalId: string, reminderFrequency: 'daily' | 'weekly' | 'monthly' = 'weekly') => {
    setGoals(goals.map(goal => 
      goal.id === goalId 
        ? { 
            ...goal, 
            isAddedToCalendar: true,
            reminderFrequency
          }
        : goal
    ));
    
    // Here we'd call a calendar service to actually add the goal
    console.log(`Added goal with ID ${goalId} to calendar with ${reminderFrequency} reminders`);
  };

  // Calculate number of days until due date
  const getDaysRemaining = (dueDate: Date) => {
    const now = new Date();
    const diffTime = dueDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // Show due date status
  const getDueDateStatus = (dueDate: Date) => {
    const daysRemaining = getDaysRemaining(dueDate);
    
    if (daysRemaining < 0) {
      return <span className="text-red-600">Overdue</span>;
    } else if (daysRemaining === 0) {
      return <span className="text-orange-600">Due today</span>;
    } else if (daysRemaining <= 7) {
      return <span className="text-orange-600">{daysRemaining} days left</span>;
    } else {
      return <span className="text-green-600">{daysRemaining} days left</span>;
    }
  };

  // Get goal category label and color
  const getCategoryInfo = (category: Goal['category']) => {
    switch (category) {
      case 'health':
        return { label: 'Health & Fitness', color: 'bg-green-100 text-green-800' };
      case 'mental':
        return { label: 'Mental Wellbeing', color: 'bg-blue-100 text-blue-800' };
      case 'career':
        return { label: 'Career & Skills', color: 'bg-purple-100 text-purple-800' };
      case 'personal':
        return { label: 'Personal Growth', color: 'bg-yellow-100 text-yellow-800' };
      default:
        return { label: 'Other', color: 'bg-gray-100 text-gray-800' };
    }
  };

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">SMART Goals</h2>
          <p className="mt-4 text-lg text-gray-600">
            Create structured, achievable goals with AI-powered suggestions
          </p>
        </div>
        
        {/* Goal Creation Section */}
        {!isCreatingGoal ? (
          <div className="max-w-3xl mx-auto mb-16">
            <button
              onClick={() => setIsCreatingGoal(true)}
              className="w-full py-8 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:text-blue-600 hover:border-blue-500 transition-colors flex flex-col items-center justify-center"
            >
              <PlusCircle className="h-12 w-12 mb-3" />
              <span className="text-lg font-medium">Create New SMART Goal</span>
            </button>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-md p-6 mb-16">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Create a SMART Goal</h3>
              <button
                onClick={() => {
                  setIsCreatingGoal(false);
                  setUserInput('');
                  setSuggestion(null);
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            {!suggestion ? (
              // Goal input form
              <div>
                <div className="mb-6">
                  <label htmlFor="goal-input" className="block text-sm font-medium text-gray-700 mb-2">
                    What do you want to achieve?
                  </label>
                  <div className="flex">
                    <input
                      id="goal-input"
                      type="text"
                      value={userInput}
                      onChange={(e) => setUserInput(e.target.value)}
                      className="flex-1 border-gray-300 rounded-l-md shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full"
                      placeholder="E.g., Practice meditation daily for anxiety reduction"
                    />
                    <button
                      onClick={generateGoalSuggestions}
                      disabled={!userInput.trim() || isLoading}
                      className="bg-blue-600 text-white px-4 py-2 rounded-r-md hover:bg-blue-700 disabled:bg-gray-400 flex items-center"
                    >
                      {isLoading ? (
                        <span className="inline-block animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2"></span>
                      ) : (
                        <Sparkles className="h-4 w-4 mr-2" />
                      )}
                      Generate
                    </button>
                  </div>
                  <p className="mt-2 text-sm text-gray-500">
                    Describe your goal in simple terms, and our AI will help format it into a SMART goal
                  </p>
                </div>
              </div>
            ) : (
              // SMART goal suggestions
              <div>
                <div className="mb-6">
                  <div className="mb-2 flex justify-between items-center">
                    <h4 className="font-medium text-gray-900">AI-Generated SMART Goal</h4>
                    <button
                      onClick={() => {
                        setSuggestion(null);
                        setUserInput('');
                      }}
                      className="text-sm text-blue-600 hover:text-blue-800"
                    >
                      Start Over
                    </button>
                  </div>
                  
                  <div className="bg-blue-50 rounded-lg p-4 mb-4">
                    <h5 className="font-medium text-gray-900 mb-2">{selectedSuggestion?.title}</h5>
                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="font-medium">Specific:</span> {selectedSuggestion?.specific}
                      </div>
                      <div>
                        <span className="font-medium">Measurable:</span> {selectedSuggestion?.measurable}
                      </div>
                      <div>
                        <span className="font-medium">Achievable:</span> {selectedSuggestion?.achievable}
                      </div>
                      <div>
                        <span className="font-medium">Relevant:</span> {selectedSuggestion?.relevant}
                      </div>
                      <div>
                        <span className="font-medium">Time-bound:</span> {selectedSuggestion?.timebound}
                      </div>
                    </div>
                  </div>
                  
                  {/* Calendar Integration */}
                  <div className="mb-6">
                    <div className="flex items-center mb-2">
                      <input
                        id="add-to-calendar"
                        type="checkbox"
                        checked={calendarSettings.showCalendar}
                        onChange={(e) => setCalendarSettings({...calendarSettings, showCalendar: e.target.checked})}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <label htmlFor="add-to-calendar" className="ml-2 block text-sm text-gray-900">
                        Add to calendar
                      </label>
                    </div>
                    
                    {calendarSettings.showCalendar && (
                      <div className="ml-6 mt-3 space-y-3">
                        <div>
                          <label htmlFor="reminder-frequency" className="block text-sm font-medium text-gray-700 mb-1">
                            Reminder frequency
                          </label>
                          <select
                            id="reminder-frequency"
                            value={calendarSettings.reminderFrequency}
                            onChange={(e) => setCalendarSettings({
                              ...calendarSettings, 
                              reminderFrequency: e.target.value as 'daily' | 'weekly' | 'monthly'
                            })}
                            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                          >
                            <option value="daily">Daily</option>
                            <option value="weekly">Weekly</option>
                            <option value="monthly">Monthly</option>
                          </select>
                        </div>
                        
                        <div className="flex items-center">
                          <input
                            id="add-preparation"
                            type="checkbox"
                            checked={calendarSettings.addPreparationTime}
                            onChange={(e) => setCalendarSettings({...calendarSettings, addPreparationTime: e.target.checked})}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                          />
                          <label htmlFor="add-preparation" className="ml-2 block text-sm text-gray-700">
                            Add 30-minute preparation time before each session
                          </label>
                        </div>
                        
                        <div className="flex items-center">
                          <input
                            id="enable-notifications"
                            type="checkbox"
                            checked={calendarSettings.enableNotifications}
                            onChange={(e) => setCalendarSettings({...calendarSettings, enableNotifications: e.target.checked})}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                          />
                          <label htmlFor="enable-notifications" className="ml-2 block text-sm text-gray-700">
                            Enable notifications (15 minutes before)
                          </label>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex justify-end space-x-3">
                    <button
                      onClick={() => {
                        setSuggestion(null);
                        setSelectedSuggestion(null);
                      }}
                      className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={createGoal}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      Save Goal
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
        
        {/* Goals List */}
        <div>
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Your Goals</h3>
          
          {goals.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <Target className="h-12 w-12 text-gray-400 mx-auto mb-3" />
              <h3 className="text-lg font-medium text-gray-900 mb-1">No goals yet</h3>
              <p className="text-gray-500">Create your first SMART goal to get started</p>
            </div>
          ) : (
            <div className="space-y-6">
              {goals.map(goal => (
                <div 
                  key={goal.id}
                  className={`bg-white rounded-lg shadow-sm border overflow-hidden ${
                    selectedGoal === goal.id ? 'border-blue-500' : 'border-gray-200'
                  }`}
                >
                  <div className="p-6">
                    <div className="flex flex-wrap items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center mb-1">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryInfo(goal.category).color}`}>
                            {getCategoryInfo(goal.category).label}
                          </span>
                          {goal.isAddedToCalendar && (
                            <span className="ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                              <CalendarIcon className="h-3 w-3 mr-1" />
                              {goal.reminderFrequency?.charAt(0).toUpperCase() + goal.reminderFrequency?.slice(1)} reminders
                            </span>
                          )}
                        </div>
                        <h4 className="text-lg font-semibold text-gray-900">{goal.title}</h4>
                        <p className="text-sm text-gray-500 mt-1">{goal.description}</p>
                      </div>
                      <div className="flex space-x-2 mt-2 sm:mt-0">
                        <button 
                          onClick={() => setIsEditingGoal(goal.id === isEditingGoal ? null : goal.id)}
                          className="p-1 text-gray-400 hover:text-blue-600 rounded-full"
                        >
                          <Edit2 className="h-5 w-5" />
                        </button>
                        <button className="p-1 text-gray-400 hover:text-red-600 rounded-full">
                          <Trash2 className="h-5 w-5" />
                        </button>
                        <button 
                          onClick={() => setSelectedGoal(goal.id === selectedGoal ? null : goal.id)}
                          className="p-1 text-gray-400 hover:text-gray-600 rounded-full"
                        >
                          {selectedGoal === goal.id ? (
                            <ChevronDown className="h-5 w-5" />
                          ) : (
                            <ChevronRight className="h-5 w-5" />
                          )}
                        </button>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">Progress</span>
                        <span className="text-sm text-gray-600">{goal.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div
                          className="bg-blue-600 h-2.5 rounded-full transition-all duration-500"
                          style={{ width: `${goal.progress}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap justify-between text-sm">
                      <div className="flex items-center mr-4">
                        <Clock className="h-4 w-4 text-gray-400 mr-1" />
                        <span className="text-gray-600">
                          Started: {goal.startDate.toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center">
                        <Target className="h-4 w-4 text-gray-400 mr-1" />
                        <span className="text-gray-600">
                          Due: {goal.dueDate.toLocaleDateString()} ({getDueDateStatus(goal.dueDate)})
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Expanded View */}
                  {selectedGoal === goal.id && (
                    <div className="border-t border-gray-200 bg-gray-50 p-6">
                      {/* SMART Details */}
                      <div className="mb-6">
                        <h5 className="font-medium text-gray-900 mb-3">SMART Details</h5>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                          <div className="bg-white p-3 rounded-md border border-gray-200">
                            <span className="font-medium text-gray-900">S - Specific: </span>
                            <span className="text-gray-700">{goal.specific}</span>
                          </div>
                          <div className="bg-white p-3 rounded-md border border-gray-200">
                            <span className="font-medium text-gray-900">M - Measurable: </span>
                            <span className="text-gray-700">{goal.measurable}</span>
                          </div>
                          <div className="bg-white p-3 rounded-md border border-gray-200">
                            <span className="font-medium text-gray-900">A - Achievable: </span>
                            <span className="text-gray-700">{goal.achievable}</span>
                          </div>
                          <div className="bg-white p-3 rounded-md border border-gray-200">
                            <span className="font-medium text-gray-900">R - Relevant: </span>
                            <span className="text-gray-700">{goal.relevant}</span>
                          </div>
                          <div className="bg-white p-3 rounded-md border border-gray-200 md:col-span-2">
                            <span className="font-medium text-gray-900">T - Time-bound: </span>
                            <span className="text-gray-700">{goal.timebound}</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Milestones */}
                      <div className="mb-6">
                        <div className="flex justify-between items-center mb-3">
                          <h5 className="font-medium text-gray-900">Milestones</h5>
                          <button
                            onClick={() => setIsAddingMilestone(!isAddingMilestone)}
                            className="text-sm text-blue-600 hover:text-blue-800 inline-flex items-center"
                          >
                            <PlusCircle className="h-4 w-4 mr-1" />
                            Add Milestone
                          </button>
                        </div>
                        
                        {/* Add Milestone Form */}
                        {isAddingMilestone && (
                          <div className="bg-white border border-gray-200 rounded-md p-4 mb-4">
                            <h6 className="font-medium text-gray-900 mb-3">New Milestone</h6>
                            <div className="space-y-4">
                              <div>
                                <label htmlFor="milestone-title" className="block text-sm font-medium text-gray-700 mb-1">
                                  Title
                                </label>
                                <input
                                  id="milestone-title"
                                  type="text"
                                  value={newMilestone.title}
                                  onChange={(e) => setNewMilestone({...newMilestone, title: e.target.value})}
                                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                />
                              </div>
                              <div>
                                <label htmlFor="milestone-description" className="block text-sm font-medium text-gray-700 mb-1">
                                  Description
                                </label>
                                <textarea
                                  id="milestone-description"
                                  value={newMilestone.description}
                                  onChange={(e) => setNewMilestone({...newMilestone, description: e.target.value})}
                                  rows={2}
                                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                />
                              </div>
                              <div>
                                <label htmlFor="milestone-date" className="block text-sm font-medium text-gray-700 mb-1">
                                  Due Date
                                </label>
                                <input
                                  id="milestone-date"
                                  type="date"
                                  value={newMilestone.dueDate.toISOString().split('T')[0]}
                                  onChange={(e) => setNewMilestone({
                                    ...newMilestone, 
                                    dueDate: new Date(e.target.value)
                                  })}
                                  className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                                />
                              </div>
                              <div className="flex justify-end space-x-3 pt-2">
                                <button
                                  onClick={() => setIsAddingMilestone(false)}
                                  className="px-3 py-1 border border-gray-300 text-gray-700 text-sm rounded-md hover:bg-gray-50"
                                >
                                  Cancel
                                </button>
                                <button
                                  onClick={() => addMilestone(goal.id)}
                                  className="px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
                                >
                                  Add Milestone
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                        
                        {/* Milestones List */}
                        {goal.milestones.length > 0 ? (
                          <div className="space-y-3">
                            {goal.milestones
                              .sort((a, b) => a.dueDate.getTime() - b.dueDate.getTime())
                              .map((milestone) => (
                                <div key={milestone.id} className="flex items-start p-3 bg-white rounded-md border border-gray-200">
                                  <div className="mr-3 mt-0.5">
                                    <button
                                      onClick={() => toggleMilestoneCompletion(goal.id, milestone.id)}
                                      className={`w-5 h-5 rounded-full flex items-center justify-center ${
                                        milestone.completed
                                          ? 'bg-blue-600 text-white'
                                          : 'border-2 border-gray-300'
                                      }`}
                                    >
                                      {milestone.completed && <CheckCircle className="h-4 w-4" />}
                                    </button>
                                  </div>
                                  <div className="flex-1">
                                    <h6 className={`font-medium ${milestone.completed ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                                      {milestone.title}
                                    </h6>
                                    <p className={`text-xs ${milestone.completed ? 'text-gray-500' : 'text-gray-700'}`}>
                                      {milestone.description}
                                    </p>
                                    <div className="mt-1 flex items-center text-xs text-gray-500">
                                      <Calendar className="h-3 w-3 mr-1" />
                                      <span>{milestone.dueDate.toLocaleDateString()}</span>
                                    </div>
                                  </div>
                                </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-4 bg-white border border-gray-200 rounded-md">
                            <p className="text-gray-500 text-sm">No milestones created yet</p>
                          </div>
                        )}
                      </div>
                      
                      {/* Calendar Integration */}
                      <div>
                        <h5 className="font-medium text-gray-900 mb-3">Calendar Integration</h5>
                        {goal.isAddedToCalendar ? (
                          <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
                            <div className="flex items-start">
                              <Calendar className="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
                              <div>
                                <p className="text-blue-800">
                                  This goal is added to your calendar with {goal.reminderFrequency} reminders.
                                </p>
                                <div className="mt-2 flex space-x-3">
                                  <button
                                    onClick={() => navigate('/calendar')}
                                    className="text-sm text-blue-700 hover:text-blue-900 flex items-center"
                                  >
                                    <CalendarIcon className="h-4 w-4 mr-1" />
                                    View in Calendar
                                  </button>
                                  <button className="text-sm text-blue-700 hover:text-blue-900 flex items-center">
                                    <Bell className="h-4 w-4 mr-1" />
                                    Edit Reminders
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <button
                            onClick={() => addGoalToCalendar(goal.id)}
                            className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50"
                          >
                            <Calendar className="h-5 w-5 mr-2 text-gray-500" />
                            <span>Add to Calendar</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}