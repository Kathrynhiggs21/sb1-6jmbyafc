import React, { useState, useEffect, useRef } from 'react';
import { Search, BookOpen, Brain, Heart, ArrowRight, Tag, HelpCircle, Bookmark, Book, Smile, Globe, RefreshCw, ListChecks, PlusCircle, X, ChevronDown } from 'lucide-react';

type ReferenceCategory = 'dbt' | 'therapy' | 'mental-health' | 'all';

interface ReferenceItem {
  id: string;
  title: string;
  content: string;
  category: ReferenceCategory;
  tags: string[];
}

export function Reference() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ReferenceCategory>('all');
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchResults, setSearchResults] = useState<ReferenceItem[]>([]);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const referenceData: ReferenceItem[] = [
    // DBT Section
    {
      id: 'dbt-1',
      title: 'What is DBT?',
      content: 'Dialectical Behavior Therapy (DBT) is a cognitive behavioral treatment developed by Marsha Linehan. It emphasizes individual psychotherapy and group skills training classes to help people learn and use new skills and strategies. DBT skills include mindfulness, distress tolerance, interpersonal effectiveness, and emotion regulation.',
      category: 'dbt',
      tags: ['overview', 'definition']
    },
    {
      id: 'dbt-2',
      title: 'DBT Mindfulness Skills',
      content: 'Mindfulness is the practice of being fully aware and present in this one moment. It\'s about paying attention to what is effective, focusing on one thing at a time, and letting go of judgments. Core mindfulness skills include observing, describing, and participating with awareness, one-mindfully, and effectively.',
      category: 'dbt',
      tags: ['mindfulness', 'skills']
    },
    {
      id: 'dbt-3',
      title: 'DBT Distress Tolerance',
      content: 'Distress tolerance skills help you cope with painful events by building up your resilience and giving you new ways to soften the effects of upsetting circumstances. Key techniques include distraction, self-soothing, improving the moment, and thinking of pros and cons. Crisis survival strategies include TIPP (Temperature, Intense exercise, Paced breathing, Progressive muscle relaxation), ACCEPTS, and radical acceptance.',
      category: 'dbt',
      tags: ['distress tolerance', 'crisis', 'skills']
    },
    {
      id: 'dbt-4',
      title: 'DBT Emotion Regulation',
      content: 'Emotion regulation helps you recognize, label, and adjust your emotions. These skills help you understand the function of emotions, reduce emotional vulnerability, decrease emotional suffering, and build positive emotional experiences. Techniques include identifying emotions, understanding functions of emotions, reducing vulnerability to emotional mind, increasing positive emotions, and changing emotional responses through opposite action.',
      category: 'dbt',
      tags: ['emotions', 'regulation', 'skills']
    },
    {
      id: 'dbt-5',
      title: 'DBT Interpersonal Effectiveness',
      content: 'Interpersonal effectiveness skills help you navigate relationships, set boundaries, and express needs while maintaining self-respect and relationships with others. Key skills include DEARMAN (for objectives effectiveness), GIVE (for relationship effectiveness), and FAST (for self-respect effectiveness). These skills help you ask for what you need, say no, and cope with interpersonal conflict.',
      category: 'dbt',
      tags: ['interpersonal', 'relationships', 'skills']
    },
    // Therapy Section
    {
      id: 'therapy-1',
      title: 'Types of Therapy Approaches',
      content: 'There are many evidence-based therapeutic approaches: Cognitive Behavioral Therapy (CBT) focuses on changing unhelpful thoughts and behaviors. Psychodynamic therapy explores unconscious processes. Person-Centered therapy emphasizes empathy and unconditional positive regard. Acceptance and Commitment Therapy (ACT) promotes psychological flexibility. Exposure and Response Prevention (ERP) is effective for OCD and anxiety disorders. Each approach has different techniques and may be more effective for specific conditions.',
      category: 'therapy',
      tags: ['approaches', 'overview']
    },
    {
      id: 'therapy-2',
      title: 'What to Expect in Therapy',
      content: 'Typically, first sessions involve assessment and goal-setting. Your therapist will ask questions about your history, current concerns, and what you hope to achieve. Regular sessions usually last 45-50 minutes. Progress often isn\'t linear - some sessions may feel more productive than others. It\'s normal to feel worse before feeling better as you process difficult emotions. Homework between sessions reinforces skills. The therapeutic relationship is a key factor in successful outcomes.',
      category: 'therapy',
      tags: ['process', 'expectations']
    },
    {
      id: 'therapy-3',
      title: 'Group vs. Individual Therapy',
      content: 'Individual therapy provides personalized attention and privacy to work on specific issues. Group therapy offers support from peers with similar experiences, opportunities to practice social skills, and different perspectives. Many people benefit from a combination of both. Group therapy is particularly helpful for interpersonal issues, addiction recovery, and conditions where feeling understood by others with similar experiences is valuable. Individual therapy may be preferable for trauma work or highly personal issues.',
      category: 'therapy',
      tags: ['formats', 'comparison']
    },
    {
      id: 'therapy-4',
      title: 'Therapy Homework Ideas',
      content: 'Effective between-session work includes: Journaling about thoughts and feelings. Practicing learned skills in real-life situations. Mindfulness exercises. Reading relevant books or articles. Self-monitoring symptoms or behaviors. Completing worksheets provided by your therapist. Behavioral experiments to test beliefs. Relaxation or meditation practice. Setting and working toward small goals. Creating boundary statements to use in relationships. Consistent homework completion is associated with better therapy outcomes.',
      category: 'therapy',
      tags: ['homework', 'activities']
    },
    // Mental Health Section
    {
      id: 'mental-health-1',
      title: 'Understanding Anxiety Disorders',
      content: 'Anxiety disorders involve excessive worry or fear that interferes with daily activities. Types include Generalized Anxiety Disorder (persistent worry), Social Anxiety (fear of judgment), Panic Disorder (unexpected panic attacks), Specific Phobias, and Agoraphobia. Physical symptoms may include rapid heartbeat, shortness of breath, and muscle tension. Anxiety disorders are treatable with therapy (particularly CBT and exposure therapy), medication, or a combination. Lifestyle factors like regular exercise, adequate sleep, and limiting caffeine and alcohol can help manage symptoms.',
      category: 'mental-health',
      tags: ['anxiety', 'disorders']
    },
    {
      id: 'mental-health-2',
      title: 'Depression: Signs and Symptoms',
      content: 'Major Depressive Disorder involves persistent feelings of sadness, emptiness, or hopelessness, lasting at least two weeks and affecting daily functioning. Common symptoms include loss of interest in previously enjoyed activities, changes in appetite or weight, sleep disturbances, fatigue, feelings of worthlessness or guilt, difficulty concentrating, and thoughts of death. Depression can have physical symptoms like unexplained aches and pains. It\'s not a sign of weakness and can\'t be "snapped out of." Treatment typically includes psychotherapy, medication, or both, with lifestyle changes as supportive measures.',
      category: 'mental-health',
      tags: ['depression', 'mood disorders']
    },
    {
      id: 'mental-health-3',
      title: 'What is Emotional Regulation?',
      content: 'Emotional regulation refers to the ability to effectively manage and respond to emotional experiences. It involves recognizing emotions, understanding their triggers and functions, and responding in ways that align with your goals and values. Poor emotional regulation can contribute to impulsivity, relationship conflicts, and mental health issues. Skills for improving emotional regulation include mindfulness, identifying and labeling emotions, increasing positive emotional events, building mastery through accomplishment, and using coping strategies like deep breathing or progressive muscle relaxation before emotions become overwhelming.',
      category: 'mental-health',
      tags: ['emotions', 'regulation', 'skills']
    },
    {
      id: 'mental-health-4',
      title: 'Mindfulness Basics',
      content: 'Mindfulness is the practice of paying attention to the present moment with openness, curiosity, and without judgment. It involves awareness of thoughts, feelings, bodily sensations, and environment. Regular mindfulness practice has been shown to reduce stress, anxiety, and depression while improving concentration, emotional regulation, and relationship satisfaction. Basic practices include mindful breathing, body scan meditation, mindful walking, and mindful eating. Even brief daily practice (5-10 minutes) can be beneficial. Mindfulness isn\'t about eliminating thoughts but changing your relationship with them.',
      category: 'mental-health',
      tags: ['mindfulness', 'practices']
    },
    {
      id: 'mental-health-5',
      title: 'Understanding Trauma Responses',
      content: 'Trauma responses are normal reactions to abnormal events that threatened your physical or emotional safety. Common responses include hyperarousal (heightened alertness, anxiety), intrusion (flashbacks, nightmares), constriction (emotional numbing, dissociation), and somatic symptoms (physical manifestations of trauma). The "fight, flight, freeze, or fawn" responses describe automatic survival mechanisms. Trauma can affect how you view yourself, others, and the world. Recovery involves establishing safety, processing traumatic memories with professional support, and reconnecting with others. Trauma-informed therapy approaches include EMDR, CPT, and Somatic Experiencing.',
      category: 'mental-health',
      tags: ['trauma', 'ptsd', 'responses']
    },
    {
      id: 'mental-health-6',
      title: 'Self-Care Fundamentals',
      content: 'Self-care is any activity deliberately done to take care of your mental, emotional, and physical health. It\'s not selfish but necessary for well-being and preventing burnout. Effective self-care is personalized and includes physical aspects (adequate sleep, nutrition, movement), emotional components (expressing feelings, setting boundaries), social elements (meaningful connections), spiritual dimensions (finding purpose, meditation), and practical activities (organization, time management). Small, consistent self-care habits are more sustainable than occasional elaborate efforts. Self-care should be proactive, not just reactive to stress.',
      category: 'mental-health',
      tags: ['self-care', 'wellness']
    }
  ];

  // Focus search input on page load
  useEffect(() => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, []);

  // Update search results when search query or category changes
  useEffect(() => {
    setSearchResults(filterItems());
  }, [searchQuery, activeCategory]);

  const toggleItemExpansion = (id: string) => {
    setExpandedItems(prev => 
      prev.includes(id) ? prev.filter(itemId => itemId !== id) : [...prev, id]
    );
  };

  const filterItems = () => {
    return referenceData.filter(item => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      const matchesSearch = searchQuery === '' || 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      return matchesCategory && matchesSearch;
    });
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  };

  const categories = [
    { id: 'all', name: 'All References', icon: BookOpen },
    { id: 'dbt', name: 'DBT Skills', icon: Brain },
    { id: 'therapy', name: 'Therapy Concepts', icon: Heart },
    { id: 'mental-health', name: 'Mental Health', icon: Smile }
  ];

  return (
    <div className="bg-gradient-to-b from-white to-blue-50 min-h-screen">
      {/* Fixed search bar at the top */}
      <div className="sticky top-0 z-10 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-4">
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-blue-600" />
              </div>
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search for any mental health or therapy information..."
                className={`block w-full pl-10 pr-10 py-3 border-2 rounded-lg shadow-sm text-lg ${
                  searchFocused 
                    ? 'border-blue-500 ring-2 ring-blue-200' 
                    : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200'
                }`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
              />
              {searchQuery && (
                <button 
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={handleClearSearch}
                >
                  <X className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                </button>
              )}
            </div>
            <div className="relative group">
              <button className="bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-flex items-center">
                <span className="mr-1">Categories</span>
                <ChevronDown className="h-4 w-4" />
              </button>
              <div className="absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 hidden group-hover:block">
                <div className="py-1" role="menu" aria-orientation="vertical">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setActiveCategory(category.id as ReferenceCategory)}
                      className={`w-full text-left px-4 py-2 text-sm ${
                        activeCategory === category.id
                          ? 'bg-blue-100 text-blue-800'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                      role="menuitem"
                    >
                      <category.icon className="h-4 w-4 inline mr-2" />
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">theCenter Reference</h2>
          <p className="mt-2 text-lg text-gray-600">
            Knowledge base for therapy concepts, DBT skills, and mental health resources
          </p>
        </div>
        
        {/* Search Stats */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            {searchQuery && (
              <p className="text-sm text-gray-600">
                Found <span className="font-medium">{searchResults.length}</span> results for "<span className="font-medium">{searchQuery}</span>"
              </p>
            )}
          </div>
          
          {/* Category Pills */}
          <div className="flex flex-wrap justify-end gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id as ReferenceCategory)}
                className={`flex items-center px-3 py-1 rounded-full text-sm ${
                  activeCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                } transition-colors`}
              >
                <category.icon className="h-3 w-3 mr-1" />
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Reference Items */}
        <div className="max-w-4xl mx-auto">
          {searchResults.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg shadow-sm">
              <HelpCircle className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-lg font-medium text-gray-900">No matching references found</h3>
              <p className="mt-1 text-gray-500">Try adjusting your search terms or category filter</p>
              {searchQuery && (
                <button 
                  onClick={handleClearSearch}
                  className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
                >
                  Clear Search
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {searchResults.map((item) => (
                <div 
                  key={item.id}
                  className={`bg-white rounded-lg shadow-sm overflow-hidden transition-all ${
                    expandedItems.includes(item.id) ? 'ring-2 ring-blue-500' : ''
                  }`}
                >
                  <div 
                    className="p-4 cursor-pointer hover:bg-gray-50 flex items-center justify-between"
                    onClick={() => toggleItemExpansion(item.id)}
                  >
                    <div className="flex items-center">
                      {item.category === 'dbt' && <Brain className="h-5 w-5 text-blue-600 mr-3" />}
                      {item.category === 'therapy' && <Heart className="h-5 w-5 text-red-600 mr-3" />}
                      {item.category === 'mental-health' && <Smile className="h-5 w-5 text-green-600 mr-3" />}
                      <h3 className="font-medium text-gray-900">{item.title}</h3>
                    </div>
                    <ArrowRight className={`h-5 w-5 text-gray-400 transition-transform ${
                      expandedItems.includes(item.id) ? 'rotate-90' : ''
                    }`} />
                  </div>
                  
                  {expandedItems.includes(item.id) && (
                    <div className="px-4 pb-4 border-t border-gray-100 pt-3">
                      <p className="text-gray-700 mb-4">{item.content}</p>
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span 
                            key={tag} 
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                          >
                            <Tag className="h-3 w-3 mr-1" />
                            {tag}
                          </span>
                        ))}
                        <button className="inline-flex items-center ml-auto text-sm text-blue-600 hover:text-blue-800">
                          <Bookmark className="h-3 w-3 mr-1" />
                          Save
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Additional Actions */}
        <div className="mt-12 flex flex-wrap justify-center gap-6">
          <a 
            href="https://psychcentral.com/health/dialectical-behavioral-therapy-skills" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <Globe className="h-4 w-4 mr-2 text-gray-500" />
            External Resources
          </a>
          <button className="inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">
            <Book className="h-4 w-4 mr-2 text-gray-500" />
            Print Reference
          </button>
          <button className="inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">
            <ListChecks className="h-4 w-4 mr-2 text-gray-500" />
            Saved Items
          </button>
          <button className="inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">
            <RefreshCw className="h-4 w-4 mr-2 text-gray-500" />
            Latest Updates
          </button>
          <button className="inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">
            <PlusCircle className="h-4 w-4 mr-2 text-gray-500" />
            Suggest Topic
          </button>
        </div>
      </div>
    </div>
  );
}