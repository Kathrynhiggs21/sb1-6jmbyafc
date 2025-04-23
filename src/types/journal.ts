export interface JournalEntry {
  id: string;
  title: string;
  content: string;
  date: string;
  mood?: string;
  tags?: string[];
  isPrivate: boolean;
  templateId?: string;
}

export interface JournalTemplate {
  id: string;
  name: string;
  description: string;
  icon: string;
  prompts: string[];
  category: 'reflection' | 'therapy' | 'mindfulness' | 'gratitude';
}