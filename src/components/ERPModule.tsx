import React, { useState } from 'react';
import { 
  BarChart3, Upload, Brain, Activity, Plus, Edit2, Trash2, 
  ChevronUp, ChevronDown, ThumbsUp, X, Save, 
  Calendar, Check, Clock, Image, MessageSquare, PlusCircle, ArrowRight
} from 'lucide-react';

// Types
interface HierarchyItem {
  id: string;
  description: string;
  sudsRating: number;
  avoided: boolean;
  completed: boolean;
  dateCreated: Date;
  dateCompleted?: Date;
}

interface ExposureLog {
  id: string;
  hierarchyItemId: string;
  date: Date;
  initialSUDS: number;
  peakSUDS: number;
  finalSUDS: number;
  duration: number; // in minutes
  notes: string;
  successRating: number;
}

interface Evidence {
  id: string;
  exposureLogId: string;
  type: 'image' | 'audio' | 'note';
  content: string;
  date: Date;
}

// Sample data
const sampleHierarchy: HierarchyItem[] = [
  {
    id: '1',
    description: 'Touch a doorknob without washing hands for 5 minutes',
    sudsRating: 7,
    avoided: true,
    completed: false,
    dateCreated: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)
  },
  {
    id: '2',
    description: 'Leave the house without checking locks three times',
    sudsRating: 8,
    avoided: true,
    completed: false,
    dateCreated: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000)
  },
  {
    id: '3',
    description: 'Put hands on public bus handles',
    sudsRating: 6,
    avoided: true,
    completed: false,
    dateCreated: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  },
  {
    id: '4',
    description: 'Use a public bathroom without excess cleaning',
    sudsRating: 9,
    avoided: true,
    completed: false,
    dateCreated: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
  }
];

const sampleLogs: ExposureLog[] = [
  {
    id: '1',
    hierarchyItemId: '1',
    date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    initialSUDS: 7,
    peakSUDS: 9,
    finalSUDS: 5,
    duration: 15,
    notes: 'First attempt. Very anxious but managed to complete it.',
    successRating: 4
  },
  {
    id: '2',
    hierarchyItemId: '1',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    initialSUDS: 6,
    peakSUDS: 8,
    finalSUDS: 4,
    duration: 20,
    notes: 'Second attempt. Still anxious but slightly better than first try.',
    successRating: 5
  },
  {
    id: '3',
    hierarchyItemId: '3',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    initialSUDS: 6,
    peakSUDS: 7,
    finalSUDS: 3,
    duration: 10,
    notes: 'Used hand sanitizer immediately after, but still an improvement.',
    successRating: 6
  }
];

// AI Suggestions based on hierarchy items
const getAISuggestions = (hierarchyItems: HierarchyItem[]): string[] => {
  if (hierarchyItems.length === 0) return [];
  
  // Actual suggestions will come from backend in production
  const suggestions = [
    "Try extending the duration of your exposure by 5 minutes each session",
    "Consider doing exposures at different times of day to generalize your learning",
    "Focus on reducing safety behaviors during your next exposure",
    "For items with high SUDS ratings, try breaking them down into smaller steps",
    "After completing an exposure, wait before washing hands to maximize learning",
    "Practice mindfulness techniques during exposures to stay present with anxiety",
    "Remember that the goal is to learn that anxiety will decrease naturally",
    "Consider combining two lower-rated exposures for more efficient progress"
  ];
  
  // Return random subset of suggestions
  return suggestions.sort(() => 0.5 - Math.random()).slice(0, 3);
};

export function ERPModule() {
  // State
  const [activeTab, setActiveTab] = useState<'hierarchy' | 'progress' | 'evidence' | 'guidance'>('hierarchy');
  const [hierarchyItems, setHierarchyItems] = useState<HierarchyItem[]>(sampleHierarchy);
  const [exposureLogs, setExposureLogs] = useState<ExposureLog[]>(sampleLogs);
  const [newItemText, setNewItemText] = useState('');
  const [newItemSUDS, setNewItemSUDS] = useState(5);
  const [showNewItemForm, setShowNewItemForm] = useState(false);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [showLogForm, setShowLogForm] = useState(false);
  const [newLog, setNewLog] = useState<Partial<ExposureLog>>({
    hierarchyItemId: '',
    initialSUDS: 5,
    peakSUDS: 7,
    finalSUDS: 3,
    duration: 15,
    notes: '',
    successRating: 5
  });
  
  // Find selected item
  const selectedItem = selectedItemId 
    ? hierarchyItems.find(item => item.id === selectedItemId) 
    : null;
  
  // Get logs for selected item
  const selectedItemLogs = selectedItemId
    ? exposureLogs.filter(log => log.hierarchyItemId === selectedItemId)
    : [];
  
  // Sort hierarchy by SUDS rating (higher first)
  const sortedHierarchy = [...hierarchyItems].sort((a, b) => b.sudsRating - a.sudsRating);
  
  // Handlers
  const handleAddItem = () => {
    if (!newItemText.trim()) return;
    
    const newItem: HierarchyItem = {
      id: Date.now().toString(),
      description: newItemText,
      sudsRating: newItemSUDS,
      avoided: true,
      completed: false,
      dateCreated: new Date()
    };
    
    setHierarchyItems([...hierarchyItems, newItem]);
    setNewItemText('');
    setNewItemSUDS(5);
    setShowNewItemForm(false);
  };
  
  const handleUpdateItem = (id: string, updates: Partial<HierarchyItem>) => {
    setHierarchyItems(hierarchyItems.map(item => 
      item.id === id ? { ...item, ...updates } : item
    ));
  };
  
  const handleDeleteItem = (id: string) => {
    setHierarchyItems(hierarchyItems.filter(item => item.id !== id));
    if (selectedItemId === id) {
      setSelectedItemId(null);
    }
  };
  
  const handleAddLog = () => {
    if (!selectedItemId || !newLog.initialSUDS) return;
    
    const log: ExposureLog = {
      id: Date.now().toString(),
      hierarchyItemId: selectedItemId,
      date: new Date(),
      initialSUDS: newLog.initialSUDS || 5,
      peakSUDS: newLog.peakSUDS || 7,
      finalSUDS: newLog.finalSUDS || 3,
      duration: newLog.duration || 15,
      notes: newLog.notes || '',
      successRating: newLog.successRating || 5
    };
    
    setExposureLogs([...exposureLogs, log]);
    
    // Reset form
    setShowLogForm(false);
    setNewLog({
      hierarchyItemId: '',
      initialSUDS: 5,
      peakSUDS: 7,
      finalSUDS: 3,
      duration: 15,
      notes: '',
      successRating: 5
    });
  };
  
  // UI components 
  const SUDSRating = ({ rating }: { rating: number }) => {
    const getColor = (r: number) => {
      if (r <= 3) return 'bg-green-100 text-green-800';
      if (r <= 6) return 'bg-yellow-100 text-yellow-800';
      return 'bg-red-100 text-red-800';
    };
    
    return (
      <span className={`px-2 py-1 rounded text-xs font-medium ${getColor(rating)}`}>
        SUDS: {rating}/10
      </span>
    );
  };
  
  const RatingSlider = ({ 
    value, 
    onChange, 
    min = 0, 
    max = 10,
    label
  }: { 
    value: number; 
    onChange: (val: number) => void;
    min?: number;
    max?: number;
    label?: string;
  }) => (
    <div className="w-full">
      {label && <span className="text-sm text-gray-700 mb-1 block">{label}</span>}
      <div className="flex items-center">
        <input 
          type="range" 
          min={min} 
          max={max} 
          value={value} 
          onChange={e => onChange(parseInt(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
        />
        <span className="ml-2 text-sm font-medium text-gray-700 min-w-[30px]">{value}</span>
      </div>
    </div>
  );
  
  // Tab navigation
  const tabs = [
    { id: 'hierarchy', label: 'Hierarchy Builder', icon: BarChart3 },
    { id: 'progress', label: 'Progress Tracking', icon: Activity },
    { id: 'evidence', label: 'Evidence Collection', icon: Upload },
    { id: 'guidance', label: 'AI Guidance', icon: Brain }
  ];
  
  // Render functions
  const renderHierarchyTab = () => (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900">Exposure Hierarchy</h3>
        <button 
          onClick={() => setShowNewItemForm(true)}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add New Item
        </button>
      </div>
      
      {showNewItemForm && (
        <div className="bg-blue-50 rounded-lg p-4 mb-6">
          <div className="flex justify-between items-start mb-3">
            <h4 className="text-lg font-medium text-gray-900">Add New Exposure Item</h4>
            <button 
              onClick={() => setShowNewItemForm(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Exposure Description
            </label>
            <textarea
              value={newItemText}
              onChange={e => setNewItemText(e.target.value)}
              className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              rows={3}
              placeholder="Describe the exposure task..."
            ></textarea>
          </div>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              SUDS Rating (Subjective Units of Distress)
            </label>
            <RatingSlider value={newItemSUDS} onChange={setNewItemSUDS} />
            <p className="mt-1 text-xs text-gray-500">
              How distressing would this exposure be? (0 = No distress, 10 = Extreme distress)
            </p>
          </div>
          
          <div className="flex justify-end space-x-3">
            <button
              onClick={() => setShowNewItemForm(false)}
              className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleAddItem}
              disabled={!newItemText.trim()}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add to Hierarchy
            </button>
          </div>
        </div>
      )}
      
      {hierarchyItems.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <BarChart3 className="h-12 w-12 text-gray-400 mx-auto mb-3" />
          <h3 className="text-lg font-medium text-gray-900 mb-1">No items in your hierarchy yet</h3>
          <p className="text-gray-500 mb-4">Add your first exposure task to begin</p>
          <button 
            onClick={() => setShowNewItemForm(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-4 w-4 mr-2 inline" />
            Add First Item
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {sortedHierarchy.map(item => (
            <div 
              key={item.id} 
              className={`border rounded-lg transition-shadow hover:shadow-md ${
                selectedItemId === item.id ? 'border-blue-500 bg-blue-50' : 'border-gray-200'
              }`}
            >
              <div 
                className="p-4 cursor-pointer"
                onClick={() => setSelectedItemId(item.id === selectedItemId ? null : item.id)}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1 pr-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <SUDSRating rating={item.sudsRating} />
                      {item.completed && (
                        <span className="px-2 py-1 rounded bg-green-100 text-green-800 text-xs font-medium">
                          Completed
                        </span>
                      )}
                    </div>
                    <p className="text-gray-900">{item.description}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingItemId(item.id === editingItemId ? null : item.id);
                      }}
                      className="p-1 text-gray-500 hover:text-blue-600 rounded-full"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        if (window.confirm('Are you sure you want to delete this item?')) {
                          handleDeleteItem(item.id);
                        }
                      }}
                      className="p-1 text-gray-500 hover:text-red-600 rounded-full"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    {selectedItemId === item.id ? (
                      <ChevronUp className="h-5 w-5 text-gray-400" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-400" />
                    )}
                  </div>
                </div>
                
                {editingItemId === item.id && (
                  <div className="mt-3 p-3 bg-gray-50 rounded-md">
                    <div className="mb-3">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Description
                      </label>
                      <textarea
                        value={item.description}
                        onChange={e => handleUpdateItem(item.id, { description: e.target.value })}
                        className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                        rows={2}
                      ></textarea>
                    </div>
                    <div className="mb-3">
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        SUDS Rating
                      </label>
                      <RatingSlider 
                        value={item.sudsRating} 
                        onChange={(val) => handleUpdateItem(item.id, { sudsRating: val })} 
                      />
                    </div>
                    <div className="flex items-center mb-3">
                      <label className="flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={item.completed}
                          onChange={(e) => handleUpdateItem(item.id, { 
                            completed: e.target.checked,
                            dateCompleted: e.target.checked ? new Date() : undefined
                          })}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-sm text-gray-700">Mark as completed</span>
                      </label>
                    </div>
                    <div className="flex justify-end">
                      <button
                        onClick={() => setEditingItemId(null)}
                        className="px-3 py-1 text-sm bg-blue-600 text-white rounded hover:bg-blue-700"
                      >
                        <Save className="h-3 w-3 mr-1 inline" />
                        Save Changes
                      </button>
                    </div>
                  </div>
                )}
              </div>
              
              {selectedItemId === item.id && (
                <div className="border-t border-gray-200 p-4 bg-gray-50">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-medium text-gray-900">Exposure Practice Logs</h4>
                    <button
                      onClick={() => {
                        setShowLogForm(true);
                        setNewLog({ ...newLog, hierarchyItemId: item.id });
                      }}
                      className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
                    >
                      <Plus className="h-4 w-4 mr-1" />
                      Add Practice Log
                    </button>
                  </div>
                  
                  {showLogForm && newLog.hierarchyItemId === item.id && (
                    <div className="mb-4 p-4 bg-blue-50 rounded-lg">
                      <div className="flex justify-between items-start mb-3">
                        <h5 className="font-medium text-gray-900">Log New Practice</h5>
                        <button
                          onClick={() => setShowLogForm(false)}
                          className="text-gray-500 hover:text-gray-700"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                      
                      <div className="space-y-4">
                        <div>
                          <RatingSlider 
                            label="Initial SUDS (before starting)" 
                            value={newLog.initialSUDS || 5} 
                            onChange={(val) => setNewLog({ ...newLog, initialSUDS: val })} 
                          />
                        </div>
                        
                        <div>
                          <RatingSlider 
                            label="Peak SUDS (highest during exposure)" 
                            value={newLog.peakSUDS || 7} 
                            onChange={(val) => setNewLog({ ...newLog, peakSUDS: val })} 
                          />
                        </div>
                        
                        <div>
                          <RatingSlider 
                            label="Final SUDS (after completion)" 
                            value={newLog.finalSUDS || 3} 
                            onChange={(val) => setNewLog({ ...newLog, finalSUDS: val })} 
                          />
                        </div>
                        
                        <div>
                          <label className="text-sm text-gray-700 mb-1 block">
                            Duration (minutes)
                          </label>
                          <input
                            type="number"
                            value={newLog.duration || 15}
                            onChange={(e) => setNewLog({ ...newLog, duration: parseInt(e.target.value) })}
                            className="w-24 border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                            min={1}
                          />
                        </div>
                        
                        <div>
                          <label className="text-sm text-gray-700 mb-1 block">
                            Notes
                          </label>
                          <textarea
                            value={newLog.notes || ''}
                            onChange={(e) => setNewLog({ ...newLog, notes: e.target.value })}
                            className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                            rows={2}
                            placeholder="How did it go? Any observations?"
                          ></textarea>
                        </div>
                        
                        <div>
                          <RatingSlider 
                            label="Success Rating (how successful was this practice?)" 
                            value={newLog.successRating || 5} 
                            onChange={(val) => setNewLog({ ...newLog, successRating: val })} 
                          />
                        </div>
                        
                        <div className="flex justify-end">
                          <button
                            onClick={handleAddLog}
                            className="px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                          >
                            Save Log
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {selectedItemLogs.length === 0 ? (
                    <div className="text-center py-6 bg-white rounded-lg border border-gray-200">
                      <Activity className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-500">No practice logs yet</p>
                      <button
                        onClick={() => {
                          setShowLogForm(true);
                          setNewLog({ ...newLog, hierarchyItemId: item.id });
                        }}
                        className="mt-2 text-sm text-blue-600 hover:text-blue-800"
                      >
                        Add your first log
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {[...selectedItemLogs]
                        .sort((a, b) => b.date.getTime() - a.date.getTime())
                        .map(log => (
                        <div key={log.id} className="bg-white p-3 rounded-lg border border-gray-200">
                          <div className="flex justify-between items-start">
                            <div>
                              <div className="flex items-center text-sm text-gray-500 mb-1">
                                <Calendar className="h-3 w-3 mr-1" />
                                <span>{log.date.toLocaleDateString()}</span>
                                <span className="mx-2">•</span>
                                <Clock className="h-3 w-3 mr-1" />
                                <span>{log.duration} minutes</span>
                              </div>
                              
                              <div className="flex items-center space-x-2 mb-2">
                                <span className="text-xs text-gray-700">Initial SUDS: {log.initialSUDS}</span>
                                <ArrowRight className="h-3 w-3 text-gray-400" />
                                <span className="text-xs text-gray-700">Peak: {log.peakSUDS}</span>
                                <ArrowRight className="h-3 w-3 text-gray-400" />
                                <span className="text-xs text-gray-700">Final: {log.finalSUDS}</span>
                              </div>
                              
                              {log.notes && <p className="text-sm text-gray-700">{log.notes}</p>}
                            </div>
                            <div className="flex items-center">
                              <ThumbsUp className={`h-4 w-4 mr-1 ${
                                log.successRating >= 7 ? 'text-green-500' :
                                log.successRating >= 4 ? 'text-yellow-500' : 'text-red-500'
                              }`} />
                              <span className="text-sm font-medium">{log.successRating}/10</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
  
  const renderProgressTab = () => {
    // Compute statistics
    const totalExposures = exposureLogs.length;
    const uniqueItems = new Set(exposureLogs.map(log => log.hierarchyItemId)).size;
    const averageInitialSUDS = exposureLogs.reduce((sum, log) => sum + log.initialSUDS, 0) / Math.max(1, totalExposures);
    const averageFinalSUDS = exposureLogs.reduce((sum, log) => sum + log.finalSUDS, 0) / Math.max(1, totalExposures);
    const averageReduction = averageInitialSUDS - averageFinalSUDS;
    const totalDuration = exposureLogs.reduce((sum, log) => sum + log.duration, 0);
    
    // Logs grouped by date (for timeline)
    const logsByDate = exposureLogs.reduce((groups, log) => {
      const date = log.date.toLocaleDateString();
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(log);
      return groups;
    }, {} as Record<string, ExposureLog[]>);
    
    return (
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-6">Progress Overview</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
            <h4 className="text-gray-500 text-sm">Total Exposures</h4>
            <p className="text-2xl font-bold text-gray-900">{totalExposures}</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
            <h4 className="text-gray-500 text-sm">Items Practiced</h4>
            <p className="text-2xl font-bold text-gray-900">{uniqueItems}</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
            <h4 className="text-gray-500 text-sm">Average SUDS Reduction</h4>
            <p className="text-2xl font-bold text-gray-900">
              {averageReduction.toFixed(1)} points
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
            <h4 className="text-gray-500 text-sm">Total Exposure Time</h4>
            <p className="text-2xl font-bold text-gray-900">{totalDuration} mins</p>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200 mb-8">
          <h4 className="font-medium text-gray-900 mb-4">Habituation Progress</h4>
          <div className="h-60 flex items-end">
            {/* Placeholder for actual chart */}
            <div className="flex-1 flex items-end justify-around h-full pb-8 pt-4">
              {[...Array(7)].map((_, i) => {
                // Generate some fake data for visualization
                const initialHeight = 50 + Math.random() * 30;
                const finalHeight = Math.max(10, initialHeight - (10 + i * 4 + Math.random() * 5));
                
                return (
                  <div key={i} className="flex flex-col items-center mx-1">
                    <div className="w-8 bg-blue-500 rounded-t-sm" style={{ height: `${initialHeight}px` }}></div>
                    <div className="w-8 bg-green-500 rounded-t-sm ml-2" style={{ height: `${finalHeight}px` }}></div>
                    <div className="text-xs text-gray-500 mt-2">Day {i+1}</div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex items-center justify-center space-x-6 mt-4">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-500 mr-1"></div>
              <span className="text-xs text-gray-600">Initial SUDS</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 mr-1"></div>
              <span className="text-xs text-gray-600">Final SUDS</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <h4 className="font-medium text-gray-900 mb-4">Exposure Timeline</h4>
          
          {Object.keys(logsByDate).length === 0 ? (
            <div className="text-center py-8">
              <Activity className="h-12 w-12 text-gray-300 mx-auto mb-2" />
              <p className="text-gray-500">No exposure data to display yet</p>
            </div>
          ) : (
            <div className="space-y-6">
              {Object.entries(logsByDate)
                .sort(([dateA], [dateB]) => new Date(dateB).getTime() - new Date(dateA).getTime())
                .map(([date, logs]) => (
                <div key={date} className="relative">
                  <div className="flex items-center mb-2">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <Calendar className="h-4 w-4 text-blue-600" />
                    </div>
                    <h5 className="ml-2 font-medium text-gray-900">{date}</h5>
                  </div>
                  
                  <div className="ml-4 pl-8 border-l-2 border-gray-200 space-y-3">
                    {logs.map(log => {
                      const item = hierarchyItems.find(i => i.id === log.hierarchyItemId);
                      
                      return (
                        <div key={log.id} className="bg-gray-50 p-3 rounded-lg">
                          <div className="text-sm font-medium text-gray-900 mb-1">
                            {item?.description || 'Unknown exposure'}
                          </div>
                          
                          <div className="flex items-center text-xs text-gray-500 mb-2">
                            <Clock className="h-3 w-3 mr-1" />
                            <span>{log.duration} minutes</span>
                            <span className="mx-2">•</span>
                            <span>SUDS: {log.initialSUDS} → {log.finalSUDS}</span>
                          </div>
                          
                          {log.notes && <p className="text-xs text-gray-600">{log.notes}</p>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };
  
  const renderEvidenceTab = () => (
    <div>
      <h3 className="text-xl font-semibold text-gray-900 mb-6">Evidence Collection</h3>
      
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200 mb-6">
        <div className="flex items-center mb-4">
          <Upload className="h-5 w-5 text-blue-600 mr-2" />
          <h4 className="font-medium text-gray-900">Upload Evidence</h4>
        </div>
        
        <p className="text-gray-600 mb-4">
          Document your exposure exercises with photos, audio recordings, or written notes.
          This evidence can help reinforce your progress and provide material for therapy sessions.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <button className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 transition-colors">
            <Image className="h-8 w-8 text-gray-400 mb-2" />
            <span className="text-sm font-medium text-gray-900">Add Photo</span>
            <span className="text-xs text-gray-500 mt-1">JPG, PNG</span>
          </button>
          
          <button className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 transition-colors">
            <Upload className="h-8 w-8 text-gray-400 mb-2" />
            <span className="text-sm font-medium text-gray-900">Add Audio</span>
            <span className="text-xs text-gray-500 mt-1">MP3, WAV</span>
          </button>
          
          <button className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 transition-colors">
            <MessageSquare className="h-8 w-8 text-gray-400 mb-2" />
            <span className="text-sm font-medium text-gray-900">Add Note</span>
            <span className="text-xs text-gray-500 mt-1">Text description</span>
          </button>
        </div>
        
        <div className="border-t border-gray-200 pt-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Link to Exposure Item
          </label>
          <select className="w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500">
            <option value="">Select an exposure item</option>
            {hierarchyItems.map(item => (
              <option key={item.id} value={item.id}>{item.description}</option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h4 className="font-medium text-gray-900 mb-4">Your Evidence Collection</h4>
        
        {/* For demo purposes, show some sample evidence */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <div className="h-48 bg-gray-100 flex items-center justify-center">
              <Image className="h-12 w-12 text-gray-400" />
            </div>
            <div className="p-3">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-gray-900">Public doorknob exposure</p>
                  <p className="text-xs text-gray-500">Mar 15, 2025</p>
                </div>
                <div className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                  Photo
                </div>
              </div>
            </div>
          </div>
          
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <div className="h-48 bg-gray-100 flex items-center justify-center">
              <Upload className="h-12 w-12 text-gray-400" />
            </div>
            <div className="p-3">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-gray-900">Thoughts during bus ride</p>
                  <p className="text-xs text-gray-500">Mar 12, 2025</p>
                </div>
                <div className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">
                  Audio
                </div>
              </div>
            </div>
          </div>
          
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <div className="h-48 bg-gray-100 flex flex-col items-center justify-center p-4">
              <MessageSquare className="h-12 w-12 text-gray-400 mb-2" />
              <p className="text-xs text-gray-500 text-center">
                Completed the public bathroom exposure. Initially very anxious (SUDS 8) but stayed with it for 10 minutes and anxiety reduced to SUDS 4 by the end.
              </p>
            </div>
            <div className="p-3">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium text-gray-900">Public bathroom notes</p>
                  <p className="text-xs text-gray-500">Mar 10, 2025</p>
                </div>
                <div className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                  Note
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <button className="mt-4 w-full py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-center">
          <PlusCircle className="h-4 w-4 mr-2" />
          <span>Load More Evidence</span>
        </button>
      </div>
    </div>
  );
  
  const renderGuidanceTab = () => {
    const suggestions = getAISuggestions(hierarchyItems);
    
    // Sample exposures for different anxiety types
    const exposureSuggestions = {
      contamination: [
        "Touch doorknobs without washing hands afterward",
        "Use a public restroom without excessive cleaning",
        "Share food with a trusted friend",
        "Touch money and wait 30 minutes before washing hands",
        "Prepare food without washing hands repeatedly"
      ],
      checking: [
        "Lock the door once and walk away without checking",
        "Turn off the stove and leave the kitchen without looking back",
        "Send an email without re-reading it multiple times",
        "Leave the house without checking windows and appliances repeatedly",
        "Put something important away and resist checking its location"
      ],
      perfectionism: [
        "Submit a project that is 'good enough' rather than perfect",
        "Leave one small task undone in your daily routine",
        "Write something quickly without editing or rewriting",
        "Arrange objects asymmetrically on purpose",
        "Set a time limit for a task and stop when time is up, even if not perfect"
      ],
      harm: [
        "Hold a knife while having intrusive thoughts (with therapist present)",
        "Write out feared scenarios without neutralizing thoughts",
        "Sit near a window or balcony while practicing thought acceptance",
        "Drive on a highway while practicing mindfulness of intrusive thoughts",
        "Care for a child or pet while acknowledging intrusive thoughts"
      ]
    };
    
    return (
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-6">AI Guidance</h3>
        
        <div className="bg-blue-50 rounded-lg p-6 mb-8">
          <div className="flex items-start">
            <div className="bg-white p-3 rounded-full mr-4">
              <Brain className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h4 className="text-lg font-medium text-blue-900 mb-2">Personalized Suggestions</h4>
              <p className="text-blue-800 mb-4">
                Based on your hierarchy and progress, here are some suggestions to optimize your ERP work:
              </p>
              
              <ul className="space-y-3">
                {suggestions.length > 0 ? (
                  suggestions.map((suggestion, index) => (
                    <li key={index} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-blue-800">{suggestion}</span>
                    </li>
                  ))
                ) : (
                  <li className="text-blue-800">
                    Add some items to your hierarchy to receive personalized suggestions.
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-8">
          <div className="p-6 border-b border-gray-200">
            <h4 className="font-medium text-gray-900">Sample Exposure Ideas by Category</h4>
            <p className="text-gray-500 mt-1">
              Browse these examples to help build your own exposure hierarchy
            </p>
          </div>
          
          <div className="p-4">
            <div className="flex overflow-x-auto pb-2 mb-4 space-x-2">
              {Object.keys(exposureSuggestions).map((category) => (
                <button
                  key={category}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm font-medium text-gray-800 whitespace-nowrap"
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)} OCD
                </button>
              ))}
            </div>
            
            <div className="space-y-2">
              {exposureSuggestions.contamination.map((suggestion, index) => (
                <div key={index} className="flex items-start p-3 hover:bg-gray-50 rounded-lg">
                  <div className="bg-blue-100 p-2 rounded-full mr-3">
                    <Check className="h-4 w-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-gray-900">{suggestion}</p>
                    <button className="mt-1 text-sm text-blue-600 hover:text-blue-800">
                      Add to hierarchy
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h4 className="font-medium text-gray-900 mb-4">ERP Tips and Reminders</h4>
          
          <div className="space-y-4">
            <div className="border-l-4 border-blue-500 pl-4 py-1">
              <p className="text-gray-700">
                <span className="font-medium">Habituation:</span> Anxiety naturally decreases over time when you stay in the situation without using avoidance or safety behaviors.
              </p>
            </div>
            
            <div className="border-l-4 border-purple-500 pl-4 py-1">
              <p className="text-gray-700">
                <span className="font-medium">Consistency:</span> Regular practice is more effective than occasional intense exposures.
              </p>
            </div>
            
            <div className="border-l-4 border-green-500 pl-4 py-1">
              <p className="text-gray-700">
                <span className="font-medium">Response Prevention:</span> Identify and eliminate safety behaviors and mental rituals during exposures.
              </p>
            </div>
            
            <div className="border-l-4 border-yellow-500 pl-4 py-1">
              <p className="text-gray-700">
                <span className="font-medium">Celebrate Progress:</span> Acknowledge your courage in facing fears, not just the outcome.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  return (
    <div className="bg-gradient-to-b from-white to-blue-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">ERP Mind Module</h2>
          <p className="mt-4 text-lg text-gray-600">
            Your companion for exposure and response prevention therapy
          </p>
        </div>
        
        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center mb-8 space-x-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center px-4 py-3 mb-2 rounded-lg ${
                activeTab === tab.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              } transition-colors`}
            >
              <tab.icon className="h-5 w-5 mr-2" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
        
        {/* Tab Content */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          {activeTab === 'hierarchy' && renderHierarchyTab()}
          {activeTab === 'progress' && renderProgressTab()}
          {activeTab === 'evidence' && renderEvidenceTab()}
          {activeTab === 'guidance' && renderGuidanceTab()}
        </div>
      </div>
    </div>
  );
}