import React, { useState, useEffect } from 'react';
import { PlusCircle, Filter, Calendar, Search, BookOpen, SortAsc as SortAscending, RefreshCw } from 'lucide-react';
import { JournalEntryList } from './JournalEntry';
import { JournalForm } from './JournalForm';
import { JournalTemplateSelector } from './JournalTemplates';
import { JournalEntry, JournalTemplate } from '../../types/journal';

// Mock data
const MOCK_ENTRIES: JournalEntry[] = [
  {
    id: '1',
    title: 'First DBT Group Session Reflections',
    content: `Today was my first DBT group therapy session. I was really nervous going in, but the facilitator was welcoming and the group members were supportive. We discussed mindfulness skills and practiced a breathing exercise together.

I noticed that I felt calmer after the breathing practice, though my mind kept wandering. It was reassuring to hear that this is normal and part of the process. One thing I want to remember is to "observe and describe" rather than judge my experiences.

I'm looking forward to practicing these skills this week and sharing at the next session.`,
    date: '2025-02-01',
    mood: 'Hopeful',
    tags: ['dbt', 'therapy', 'mindfulness'],
    isPrivate: false
  },
  {
    id: '2',
    title: 'Practicing TIPP Skills During Anxiety',
    content: 'I had a moment of intense anxiety today before my presentation at work. I remembered the TIPP skills we discussed in therapy and decided to try them.\n\nT - Temperature: I splashed cold water on my face\nI - Intense exercise: Did 20 jumping jacks in the bathroom\nP - Paced breathing: 4 counts in, 6 counts out for 2 minutes\nP - Progressive muscle relaxation: Tensed and released my shoulders and hands\n\nI was surprised by how much this helped bring down my anxiety. I was still nervous during the presentation, but it was manageable rather than overwhelming. This is definitely something I\'ll keep using.',
    date: '2025-01-28',
    mood: 'Accomplished',
    tags: ['anxiety', 'dbt-skills'],
    isPrivate: true
  },
  {
    id: '3',
    title: 'Weekend Mindfulness Practice',
    content: 'Spent 15 minutes this morning practicing mindfulness meditation. I focused on my breath and used the "counting breaths" technique we learned in group.\n\nI noticed that my mind wandered a lot to my to-do list, but each time I gently brought my attention back to my breath. By the end, I felt more centered and less rushed.\n\nI\'m going to try making this a daily morning habit, even if just for 5 minutes on busy days.',
    date: '2025-01-25',
    mood: 'Calm',
    tags: ['mindfulness', 'meditation'],
    isPrivate: false
  }
];

export function Journal() {
  const [entries, setEntries] = useState<JournalEntry[]>(MOCK_ENTRIES);
  const [filteredEntries, setFilteredEntries] = useState<JournalEntry[]>(MOCK_ENTRIES);
  const [showForm, setShowForm] = useState(false);
  const [editingEntry, setEditingEntry] = useState<JournalEntry | undefined>(undefined);
  const [selectedTemplate, setSelectedTemplate] = useState<JournalTemplate | undefined>(undefined);
  const [showTemplates, setShowTemplates] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [filterPrivate, setFilterPrivate] = useState<boolean | null>(null);
  
  // Apply filters and search
  useEffect(() => {
    let filtered = [...entries];
    
    // Search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(entry => 
        entry.title.toLowerCase().includes(query) || 
        entry.content.toLowerCase().includes(query) ||
        (entry.tags && entry.tags.some(tag => tag.toLowerCase().includes(query)))
      );
    }
    
    // Tag filter
    if (selectedTags.length > 0) {
      filtered = filtered.filter(entry => 
        entry.tags && selectedTags.some(tag => entry.tags.includes(tag))
      );
    }
    
    // Privacy filter
    if (filterPrivate !== null) {
      filtered = filtered.filter(entry => entry.isPrivate === filterPrivate);
    }
    
    // Sort by date (most recent first)
    filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    
    setFilteredEntries(filtered);
  }, [entries, searchQuery, selectedTags, filterPrivate]);
  
  const handleSaveEntry = (entry: JournalEntry) => {
    if (editingEntry) {
      // Update existing entry
      setEntries(entries.map(e => e.id === entry.id ? entry : e));
    } else {
      // Add new entry
      setEntries([entry, ...entries]);
    }
    
    setShowForm(false);
    setEditingEntry(undefined);
    setSelectedTemplate(undefined);
  };
  
  const handleEditEntry = (entry: JournalEntry) => {
    setEditingEntry(entry);
    setShowForm(true);
    setShowTemplates(false);
  };
  
  const handleDeleteEntry = (entryId: string) => {
    setEntries(entries.filter(entry => entry.id !== entryId));
  };
  
  const handleSelectTemplate = (template: JournalTemplate) => {
    setSelectedTemplate(template);
    setShowForm(true);
    setShowTemplates(false);
  };

  // Get all unique tags from entries
  const allTags = React.useMemo(() => {
    const tags = new Set<string>();
    entries.forEach(entry => {
      if (entry.tags) {
        entry.tags.forEach(tag => tags.add(tag));
      }
    });
    return Array.from(tags);
  }, [entries]);
  
  const toggleTagFilter = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };
  
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {showForm ? (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <JournalForm
            initialEntry={editingEntry}
            onSave={handleSaveEntry}
            onCancel={() => {
              setShowForm(false);
              setEditingEntry(undefined);
              setSelectedTemplate(undefined);
            }}
            selectedTemplate={selectedTemplate}
          />
        </div>
      ) : showTemplates ? (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Choose a Journal Template</h2>
            <button
              onClick={() => {
                setShowTemplates(false);
                setShowForm(true);
              }}
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              Skip template
            </button>
          </div>
          <JournalTemplateSelector onSelect={handleSelectTemplate} />
        </div>
      ) : (
        <>
          {/* Journal Header */}
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Reflection Journal</h1>
              <p className="text-gray-600">
                Document your progress and insights on your therapeutic journey
              </p>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setShowTemplates(true)}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 flex items-center"
              >
                <BookOpen className="h-4 w-4 mr-2" />
                <span>Templates</span>
              </button>
              <button
                onClick={() => setShowForm(true)}
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 flex items-center"
              >
                <PlusCircle className="h-4 w-4 mr-2" />
                <span>New Entry</span>
              </button>
            </div>
          </div>
          
          {/* Search and Filters */}
          <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search journal entries..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="pl-10 border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 w-full"
                />
              </div>
              
              <div className="flex gap-2">
                <div className="relative">
                  <button className="px-3 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 flex items-center">
                    <Filter className="h-4 w-4 mr-2" />
                    <span>Filter</span>
                  </button>
                </div>
                
                <button className="px-3 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 flex items-center">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>Date</span>
                </button>
                
                <button className="px-3 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 flex items-center">
                  <SortAscending className="h-4 w-4 mr-2" />
                  <span>Sort</span>
                </button>
              </div>
            </div>
            
            {/* Tag filters */}
            {allTags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {allTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => toggleTagFilter(tag)}
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      selectedTags.includes(tag)
                        ? 'bg-blue-600 text-white'
                        : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
                
                {selectedTags.length > 0 && (
                  <button
                    onClick={() => setSelectedTags([])}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 hover:bg-gray-200"
                  >
                    <RefreshCw className="h-3 w-3 mr-1" />
                    Clear filters
                  </button>
                )}
              </div>
            )}
            
            {/* Privacy filter */}
            <div className="mt-4 flex">
              <div className="flex gap-2">
                <button
                  onClick={() => setFilterPrivate(null)}
                  className={`px-3 py-1 text-sm rounded-md ${
                    filterPrivate === null
                      ? 'bg-gray-200 text-gray-800'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilterPrivate(false)}
                  className={`px-3 py-1 text-sm rounded-md ${
                    filterPrivate === false
                      ? 'bg-gray-200 text-gray-800'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Shared
                </button>
                <button
                  onClick={() => setFilterPrivate(true)}
                  className={`px-3 py-1 text-sm rounded-md ${
                    filterPrivate === true
                      ? 'bg-gray-200 text-gray-800'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Private
                </button>
              </div>
            </div>
          </div>
          
          {/* Entries List */}
          <JournalEntryList
            entries={filteredEntries}
            onEdit={handleEditEntry}
            onDelete={handleDeleteEntry}
          />
        </>
      )}
    </div>
  );
}