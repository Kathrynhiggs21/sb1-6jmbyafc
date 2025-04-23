import React from 'react';
import { Heart, MessageSquare, Share2, Bookmark, MoreHorizontal, Edit2, Trash2, Clock, Tag } from 'lucide-react';
import { JournalEntry as JournalEntryType } from '../../types/journal';
import { formatDistanceToNow } from '../../utils/dateUtils';

interface JournalEntryProps {
  entry: JournalEntryType;
  onEdit: (entry: JournalEntryType) => void;
  onDelete: (entryId: string) => void;
}

export function JournalEntry({ entry, onEdit, onDelete }: JournalEntryProps) {
  const [showActions, setShowActions] = React.useState(false);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden mb-6">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-semibold text-gray-900">{entry.title}</h3>
            <div className="flex items-center mt-1 text-sm text-gray-500">
              <Clock className="h-4 w-4 mr-1" />
              <span>{formatDistanceToNow(new Date(entry.date))}</span>
              
              {entry.mood && (
                <>
                  <span className="mx-2">•</span>
                  <span>Mood: {entry.mood}</span>
                </>
              )}
              
              {entry.isPrivate && (
                <>
                  <span className="mx-2">•</span>
                  <span className="text-purple-600">Private</span>
                </>
              )}
            </div>
          </div>
          
          <div className="relative">
            <button
              onClick={() => setShowActions(!showActions)}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <MoreHorizontal className="h-5 w-5 text-gray-500" />
            </button>
            
            {showActions && (
              <div className="absolute right-0 mt-1 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-200">
                <div className="py-1">
                  <button
                    onClick={() => {
                      onEdit(entry);
                      setShowActions(false);
                    }}
                    className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-left"
                  >
                    <Edit2 className="h-4 w-4 mr-2 text-blue-500" />
                    Edit entry
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm('Are you sure you want to delete this journal entry?')) {
                        onDelete(entry.id);
                      }
                      setShowActions(false);
                    }}
                    className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-gray-100 text-left"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete entry
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="prose max-w-none">
          {entry.content.split('\n').map((paragraph, index) => (
            <p key={index} className="mb-4 text-gray-700">
              {paragraph}
            </p>
          ))}
        </div>
        
        {entry.tags && entry.tags.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {entry.tags.map(tag => (
              <span
                key={tag}
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
              >
                <Tag className="h-3 w-3 mr-1" />
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
      
      <div className="border-t border-gray-200 px-6 py-3 flex justify-between">
        <div className="flex space-x-4">
          <button className="flex items-center text-gray-500 hover:text-blue-600">
            <Heart className="h-5 w-5 mr-1" />
            <span className="text-sm">Favorite</span>
          </button>
          <button className="flex items-center text-gray-500 hover:text-blue-600">
            <MessageSquare className="h-5 w-5 mr-1" />
            <span className="text-sm">Add Note</span>
          </button>
        </div>
        
        <div className="flex space-x-4">
          <button className="flex items-center text-gray-500 hover:text-blue-600">
            <Bookmark className="h-5 w-5 mr-1" />
            <span className="text-sm">Save</span>
          </button>
          <button className="flex items-center text-gray-500 hover:text-blue-600">
            <Share2 className="h-5 w-5 mr-1" />
            <span className="text-sm">Share</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function JournalEntryList({ 
  entries, 
  onEdit, 
  onDelete 
}: { 
  entries: JournalEntryType[],
  onEdit: (entry: JournalEntryType) => void,
  onDelete: (entryId: string) => void
}) {
  if (entries.length === 0) {
    return (
      <div className="bg-gray-50 rounded-lg p-8 text-center">
        <div className="text-gray-400 mb-3">
          <Bookmark className="h-12 w-12 mx-auto" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No journal entries yet</h3>
        <p className="text-gray-600 mb-4">Start writing to document your therapy journey</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {entries.map(entry => (
        <JournalEntry
          key={entry.id}
          entry={entry}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}