import React, { useState, useEffect } from 'react';
import { X, Save, Eye, EyeOff, Tag, Plus, Smile, Calendar } from 'lucide-react';
import { JournalEntry } from '../../types/journal';
import { JournalTemplate } from '../../types/journal';
import { JournalPromptList } from './JournalTemplates';

interface JournalFormProps {
  initialEntry?: JournalEntry;
  onSave: (entry: JournalEntry) => void;
  onCancel: () => void;
  selectedTemplate?: JournalTemplate;
}

export function JournalForm({ initialEntry, onSave, onCancel, selectedTemplate }: JournalFormProps) {
  const [title, setTitle] = useState(initialEntry?.title || '');
  const [content, setContent] = useState(initialEntry?.content || '');
  const [mood, setMood] = useState(initialEntry?.mood || '');
  const [isPrivate, setIsPrivate] = useState(initialEntry?.isPrivate || false);
  const [tags, setTags] = useState<string[]>(initialEntry?.tags || []);
  const [tagInput, setTagInput] = useState('');
  const [showTagInput, setShowTagInput] = useState(false);
  const [selectedDate, setSelectedDate] = useState(
    initialEntry?.date || new Date().toISOString().split('T')[0]
  );

  // Initialize with template content if provided
  useEffect(() => {
    if (selectedTemplate && !initialEntry) {
      setTitle(selectedTemplate.name);
      // Format prompts as bullet points in the content
      if (selectedTemplate.prompts.length > 0) {
        const promptContent = selectedTemplate.prompts
          .map(prompt => `• ${prompt}\n`)
          .join('\n');
        setContent(promptContent);
      }
      setTags([selectedTemplate.category]);
    }
  }, [selectedTemplate, initialEntry]);

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
      setShowTagInput(false);
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !content.trim()) {
      return;
    }
    
    const newEntry: JournalEntry = {
      id: initialEntry?.id || Date.now().toString(),
      title,
      content,
      date: selectedDate,
      mood: mood || undefined,
      tags: tags.length > 0 ? tags : undefined,
      isPrivate,
      templateId: selectedTemplate?.id
    };
    
    onSave(newEntry);
  };

  const moods = [
    'Happy', 'Calm', 'Anxious', 'Sad', 'Excited', 
    'Tired', 'Frustrated', 'Hopeful', 'Grateful'
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">
            {initialEntry ? 'Edit Journal Entry' : 'New Journal Entry'}
          </h2>
          <div className="flex items-center mt-1">
            <Calendar className="h-4 w-4 text-gray-500 mr-1" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="text-sm text-gray-600 border-none p-0 focus:ring-0"
            />
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() => setIsPrivate(!isPrivate)}
            className="flex items-center px-3 py-1 rounded-full text-sm border bg-white"
          >
            {isPrivate ? (
              <>
                <EyeOff className="h-4 w-4 mr-1 text-purple-600" />
                <span className="text-purple-600">Private</span>
              </>
            ) : (
              <>
                <Eye className="h-4 w-4 mr-1 text-gray-600" />
                <span className="text-gray-600">Visible</span>
              </>
            )}
          </button>
        </div>
      </div>
      
      <div>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Journal entry title..."
          className="w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 text-lg"
          required
        />
      </div>
      
      <div>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's on your mind today?"
          className="w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
          rows={10}
          required
        ></textarea>
      </div>
      
      {selectedTemplate && (
        <JournalPromptList prompts={selectedTemplate.prompts} />
      )}
      
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-gray-700">
            Current Mood
          </label>
          <Smile className="h-5 w-5 text-gray-400" />
        </div>
        <div className="flex flex-wrap gap-2">
          {moods.map((moodOption) => (
            <button
              key={moodOption}
              type="button"
              className={`px-3 py-1 rounded-full text-sm ${
                mood === moodOption
                  ? 'bg-blue-100 text-blue-800 border-blue-300 border'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-transparent border'
              }`}
              onClick={() => setMood(moodOption)}
            >
              {moodOption}
            </button>
          ))}
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Tags
        </label>
        <div className="flex flex-wrap items-center gap-2">
          {tags.map((tag) => (
            <div
              key={tag}
              className="inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium bg-blue-100 text-blue-800"
            >
              <span>{tag}</span>
              <button
                type="button"
                onClick={() => handleRemoveTag(tag)}
                className="ml-1.5 inline-flex items-center justify-center h-4 w-4 rounded-full bg-blue-200 text-blue-800 hover:bg-blue-300"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
          
          {showTagInput ? (
            <div className="inline-flex items-center">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Add tag..."
                className="border-gray-300 rounded-md shadow-sm text-sm h-8 focus:border-blue-500 focus:ring-blue-500"
                autoFocus
              />
              <button
                type="button"
                onClick={handleAddTag}
                className="ml-2 inline-flex items-center px-2 py-1 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
              >
                Add
              </button>
              <button
                type="button"
                onClick={() => setShowTagInput(false)}
                className="ml-1 text-gray-400 hover:text-gray-500"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setShowTagInput(true)}
              className="inline-flex items-center px-2 py-1 border border-gray-300 rounded-md text-sm text-gray-700 bg-white hover:bg-gray-50"
            >
              <Plus className="h-4 w-4 mr-1" />
              Add Tag
            </button>
          )}
        </div>
      </div>
      
      <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={!title.trim() || !content.trim()}
          className="px-4 py-2 border border-transparent rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Save className="h-4 w-4 mr-2 inline" />
          Save Entry
        </button>
      </div>
    </form>
  );
}