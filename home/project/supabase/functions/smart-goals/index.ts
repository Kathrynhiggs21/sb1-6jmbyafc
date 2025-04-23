// Edge function for generating SMART goals using AI
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

interface GoalRequest {
  userInput: string;
  context?: {
    previousGoals?: string[];
    preferences?: {
      timeframe?: string;
      difficulty?: 'easy' | 'moderate' | 'challenging';
    };
  };
}

interface SMARTGoal {
  title: string;
  specific: string;
  measurable: string;
  achievable: string;
  relevant: string;
  timebound: string;
}

// Helper to generate more natural, contextual responses
function generateSMARTGoal(input: string, context = {}): SMARTGoal {
  // Extract key information from the input
  const keywords = input.toLowerCase().split(/\s+/);
  const hasTimeframe = input.match(/(\d+)\s*(day|week|month|year)/i);
  const hasMeasurable = input.match(/(\d+)\s*(time|minute|hour|rep|step)/i);
  
  // Identify the primary goal category
  const categories = {
    health: ['health', 'exercise', 'fitness', 'diet', 'nutrition', 'sleep', 'meditation'],
    mental: ['anxiety', 'stress', 'mindfulness', 'therapy', 'meditation', 'calm'],
    learning: ['learn', 'study', 'practice', 'skill', 'knowledge', 'improve'],
    social: ['social', 'relationship', 'communication', 'connect', 'network'],
    productivity: ['work', 'project', 'organize', 'efficiency', 'routine']
  };

  let category = 'general';
  let maxMatches = 0;

  Object.entries(categories).forEach(([cat, words]) => {
    const matches = keywords.filter(k => words.some(w => k.includes(w))).length;
    if (matches > maxMatches) {
      category = cat;
      maxMatches = matches;
    }
  });

  // Generate a contextual response based on the category and input
  const baseGoal = input.charAt(0).toUpperCase() + input.slice(1);
  const timeframe = hasTimeframe ? hasTimeframe[0] : '4 weeks';
  
  let goal: SMARTGoal;

  switch (category) {
    case 'health':
      goal = {
        title: `Health Goal: ${baseGoal}`,
        specific: `Create a structured ${baseGoal.toLowerCase()} routine with defined activities and rest periods`,
        measurable: hasMeasurable ? `Track ${hasMeasurable[0]} per session` : 'Track progress with weekly measurements and activity logs',
        achievable: 'Start with manageable intensity and gradually increase based on comfort level',
        relevant: 'Improve overall health and well-being through consistent practice',
        timebound: `Establish routine within ${timeframe}`
      };
      break;

    case 'mental':
      goal = {
        title: `Mental Well-being: ${baseGoal}`,
        specific: `Develop a personalized approach to ${baseGoal.toLowerCase()} using evidence-based techniques`,
        measurable: hasMeasurable ? `Practice for ${hasMeasurable[0]} daily` : 'Practice techniques daily and rate effectiveness on a 1-10 scale',
        achievable: 'Begin with guided sessions and gradually develop independent practice',
        relevant: 'Enhance mental well-being and emotional resilience',
        timebound: `See improvement within ${timeframe}`
      };
      break;

    case 'learning':
      goal = {
        title: `Skill Development: ${baseGoal}`,
        specific: `Master fundamental concepts of ${baseGoal.toLowerCase()} through structured learning`,
        measurable: hasMeasurable ? `Dedicate ${hasMeasurable[0]} to practice` : 'Complete specific modules/exercises and track understanding',
        achievable: 'Progress through increasingly complex concepts at a comfortable pace',
        relevant: 'Enhance personal/professional growth through skill acquisition',
        timebound: `Achieve basic proficiency within ${timeframe}`
      };
      break;

    case 'social':
      goal = {
        title: `Social Connection: ${baseGoal}`,
        specific: `Strengthen ${baseGoal.toLowerCase()} through regular meaningful interactions`,
        measurable: hasMeasurable ? `Engage ${hasMeasurable[0]}` : 'Track number and quality of interactions weekly',
        achievable: 'Start with comfortable social situations and gradually expand',
        relevant: 'Build stronger relationships and support network',
        timebound: `Establish new patterns within ${timeframe}`
      };
      break;

    case 'productivity':
      goal = {
        title: `Productivity Enhancement: ${baseGoal}`,
        specific: `Implement structured approach to ${baseGoal.toLowerCase()}`,
        measurable: hasMeasurable ? `Complete ${hasMeasurable[0]} of focused work` : 'Track task completion and efficiency metrics',
        achievable: 'Break down into manageable tasks with clear milestones',
        relevant: 'Improve efficiency and effectiveness in daily activities',
        timebound: `Implement system within ${timeframe}`
      };
      break;

    default:
      goal = {
        title: baseGoal,
        specific: `Create a structured plan for ${baseGoal.toLowerCase()}`,
        measurable: hasMeasurable ? `Track ${hasMeasurable[0]}` : 'Define and track weekly progress metrics',
        achievable: 'Break down into smaller, manageable steps',
        relevant: 'Align with personal growth and well-being goals',
        timebound: `Achieve initial milestone within ${timeframe}`
      };
  }

  return goal;
}

// Generate alternative approaches
function generateAlternatives(goal: SMARTGoal): SMARTGoal[] {
  const timeframes = {
    'day': 'week',
    'week': 'month',
    'month': 'quarter',
    'quarter': 'year'
  };

  const intensities = {
    'daily': 'weekly',
    'weekly': 'bi-weekly',
    'bi-weekly': 'monthly'
  };

  return [
    goal,
    {
      ...goal,
      specific: `Alternative approach: ${goal.specific.toLowerCase()}`,
      measurable: Object.entries(intensities).reduce(
        (str, [curr, next]) => str.replace(curr, next),
        goal.measurable
      ),
      timebound: Object.entries(timeframes).reduce(
        (str, [curr, next]) => str.replace(curr, next),
        goal.timebound
      )
    },
    {
      ...goal,
      specific: `Different method: ${goal.specific.toLowerCase()}`,
      achievable: `Alternative strategy: ${goal.achievable.toLowerCase()}`,
      timebound: Object.entries(timeframes).reduce(
        (str, [curr, next]) => str.replace(next, curr),
        goal.timebound
      )
    }
  ];
}

Deno.serve(async (req) => {
  // Handle CORS
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { userInput, context = {} } = await req.json() as GoalRequest;
    
    if (!userInput) {
      return new Response(
        JSON.stringify({ error: 'User input is required' }),
        { 
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        }
      );
    }

    const mainGoal = generateSMARTGoal(userInput, context);
    const alternatives = generateAlternatives(mainGoal);

    return new Response(
      JSON.stringify({ 
        suggestion: mainGoal,
        alternatives
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'Failed to generate goal' }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});