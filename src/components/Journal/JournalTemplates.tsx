import React from 'react';
import { BookOpen, Brain, Heart, Sun, Cloud, ThumbsUp, Target, ArrowRight, Sparkles, Moon, Coffee } from 'lucide-react';
import { JournalTemplate } from '../../types/journal';

export const JOURNAL_TEMPLATES: JournalTemplate[] = [
  {
    id: 'daily-reflection',
    name: 'Daily Reflection',
    description: 'Reflect on your day and identify key moments and emotions',
    icon: 'Sun',
    category: 'reflection',
    prompts: [
      'What were the highlights of your day?',
      'Did anything challenging happen today? How did you handle it?',
      'What emotions were prominent today?',
      'What did you learn or discover today?',
      'What are you grateful for today?'
    ]
  },
  {
    id: 'therapy-insights',
    name: 'Therapy Insights',
    description: 'Document insights from therapy sessions and your progress',
    icon: 'Brain',
    category: 'therapy',
    prompts: [
      'What key insights did you gain from your recent therapy session?',
      'How have you been practicing the skills discussed in therapy?',
      'What patterns or triggers have you noticed since your last session?',
      'What questions do you want to explore in your next session?',
      'How have you made progress toward your therapy goals?'
    ]
  },
  {
    id: 'mindfulness-practice',
    name: 'Mindfulness Practice',
    description: 'Record your mindfulness experiences and observations',
    icon: 'BookOpen',
    category: 'mindfulness',
    prompts: [
      'How present were you able to be during your mindfulness practice today?',
      'What sensations, thoughts, or emotions arose during your practice?',
      'What distractions did you notice, and how did you respond to them?',
      'What did you observe about your thought patterns?',
      'How did you feel after your practice compared to before?'
    ]
  },
  {
    id: 'gratitude-journal',
    name: 'Gratitude Journal',
    description: "Focus on things you're grateful for to cultivate positivity",
    icon: 'Heart',
    category: 'gratitude',
    prompts: [
      'List three things you\'re grateful for today and why.',
      'Who is someone who positively impacted your life recently?',
      'What is something about yourself that you appreciate?',
      'What is a small pleasure or moment of joy you experienced today?',
      'What is something you\'re looking forward to?'
    ]
  },
  {
    id: 'mood-tracker',
    name: 'Mood Tracker',
    description: 'Track your daily moods and identify patterns',
    icon: 'Cloud',
    category: 'reflection',
    prompts: [
      'How would you rate your overall mood today (1-10)?',
      'What factors may have influenced your mood today?',
      'How did your mood fluctuate throughout the day?',
      'What activities correlated with positive mood shifts?',
      'What coping strategies did you use to manage difficult emotions?'
    ]
  },
  {
    id: 'dbt-skills-practice',
    name: 'DBT Skills Practice',
    description: 'Document your practice of DBT skills',
    icon: 'Target',
    category: 'therapy',
    prompts: [
      'Which DBT skill(s) did you practice today?',
      'What situation prompted you to use this skill?',
      'How did you implement the skill?',
      'What was the outcome of using this skill?',
      'What did you learn from this experience?'
    ]
  },
  {
    id: 'morning-intentions',
    name: 'Morning Intentions',
    description: 'Set mindful intentions for your day',
    icon: 'Coffee',
    category: 'mindfulness',
    prompts: [
      'What is your main intention or focus for today?',
      'How do you want to feel today?',
      'What self-care activities will you prioritize?',
      'What potential challenges might arise, and how will you approach them?',
      'What is one small step you can take toward your goals today?'
    ]
  },
  {
    id: 'evening-reflection',
    name: 'Evening Reflection',
    description: 'Wind down with reflective journaling before sleep',
    icon: 'Moon',
    category: 'reflection',
    prompts: [
      'What went well today?',
      'What could have gone better, and how might you approach it differently next time?',
      'What did you learn today?',
      'How did you practice self-care today?',
      'What are you releasing as you prepare for sleep?'
    ]
  }
];

export function getTemplateIcon(iconName: string) {
  switch (iconName) {
    case 'Sun':
      return <Sun />;
    case 'Brain':
      return <Brain />;
    case 'BookOpen':
      return <BookOpen />;
    case 'Heart':
      return <Heart />;
    case 'Cloud':
      return <Cloud />;
    case 'Target':
      return <Target />;
    case 'Coffee':
      return <Coffee />;
    case 'Moon':
      return <Moon />;
    default:
      return <BookOpen />;
  }
}

interface JournalTemplateCardProps {
  template: JournalTemplate;
  onSelect: (template: JournalTemplate) => void;
}

export function JournalTemplateCard({ template, onSelect }: JournalTemplateCardProps) {
  return (
    <button
      onClick={() => onSelect(template)}
      className="flex flex-col bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow text-left"
    >
      <div className="flex items-center mb-3">
        <div className={`p-2 rounded-full ${
          template.category === 'reflection' ? 'bg-blue-100 text-blue-600' :
          template.category === 'therapy' ? 'bg-purple-100 text-purple-600' :
          template.category === 'mindfulness' ? 'bg-green-100 text-green-600' :
          'bg-red-100 text-red-600'
        }`}>
          {getTemplateIcon(template.icon)}
        </div>
        <div className="ml-3">
          <h3 className="font-medium text-gray-900">{template.name}</h3>
          <p className="text-xs text-gray-500">{template.category.charAt(0).toUpperCase() + template.category.slice(1)}</p>
        </div>
      </div>
      
      <p className="text-sm text-gray-600 mb-4">{template.description}</p>
      
      <div className="mt-auto flex items-center text-sm text-blue-600">
        <span className="mr-1">Use this template</span>
        <ArrowRight className="h-4 w-4" />
      </div>
    </button>
  );
}

export function JournalTemplateSelector({ onSelect }: { onSelect: (template: JournalTemplate) => void }) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-medium text-gray-900">Journal Templates</h2>
        <button className="text-sm text-blue-600 hover:text-blue-800">View All</button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {JOURNAL_TEMPLATES.slice(0, 6).map(template => (
          <JournalTemplateCard key={template.id} template={template} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
}

export function JournalPromptList({ prompts }: { prompts: string[] }) {
  return (
    <div className="space-y-3 mt-4">
      <h3 className="font-medium text-gray-900">Journal Prompts</h3>
      <div className="space-y-2">
        {prompts.map((prompt, index) => (
          <div key={index} className="flex items-start p-3 bg-gray-50 rounded-md">
            <Sparkles className="h-5 w-5 text-blue-500 mr-2 mt-0.5" />
            <p className="text-gray-700">{prompt}</p>
          </div>
        ))}
      </div>
    </div>
  );
}