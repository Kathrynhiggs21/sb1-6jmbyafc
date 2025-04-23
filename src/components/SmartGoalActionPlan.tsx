import React, { useState } from 'react';
import { Calendar, Clock, Target, ArrowRight, CheckCircle, XCircle, AlertCircle, BarChart, ChevronDown, ChevronUp, Bookmark, FileText } from 'lucide-react';

export function SmartGoalActionPlan() {
  const [expandedSections, setExpandedSections] = useState({
    goal: true,
    timeline: true,
    metrics: true,
    resources: true,
    risks: true,
    action: true,
    calendar: true,
    alternatives: true,
    tracking: true,
  });
  
  const [selectedTimeline, setSelectedTimeline] = useState<'aggressive' | 'realistic' | 'conservative'>('realistic');
  
  const toggleSection = (section: string) => {
    setExpandedSections({
      ...expandedSections,
      [section]: !expandedSections[section],
    });
  };

  // Example data for the goal components
  const goal = {
    statement: "Establish a daily mindfulness meditation practice of 15 minutes per day to reduce anxiety levels by 30% within 12 weeks, starting May 1, 2025 and ending July 24, 2025.",
    why: "This goal matters because regular mindfulness practice has been shown to reduce symptoms of anxiety and improve overall mental well-being.",
    alignment: "This goal aligns with my broader objective of developing healthier coping mechanisms for stress and anxiety."
  };
  
  const timeline = {
    finalDeadline: "July 24, 2025",
    monthlyMilestones: [
      { month: "Month 1 (May)", description: "Establish a consistent daily practice of 5 minutes" },
      { month: "Month 2 (June)", description: "Increase duration to 10 minutes and explore different techniques" },
      { month: "Month 3 (July)", description: "Maintain 15-minute sessions and integrate mindfulness into daily activities" }
    ],
    weeklyTargets: [
      "Week 1-2: Complete at least 5 sessions per week using guided meditation apps",
      "Week 3-4: Complete at least 6 sessions per week with gradually reduced guidance",
      "Week 5-6: Complete daily meditation sessions with a mix of guided and unguided practice",
      "Week 7-8: Practice different meditation techniques (body scan, loving-kindness, breath focus)",
      "Week 9-10: Maintain daily 15-minute sessions with decreased reliance on guidance",
      "Week 11-12: Integrate brief mindfulness moments throughout the day in addition to daily practice"
    ],
    dailyActions: [
      "Schedule a specific time for meditation (morning or evening)",
      "Prepare meditation space (minimal distractions, comfortable seating)",
      "Complete the meditation session",
      "Record experiences and thoughts in a meditation journal",
      "Track anxiety levels before and after practice (1-10 scale)"
    ]
  };

  const successMetrics = [
    {
      title: "Meditation Frequency",
      description: "Number of meditation sessions completed per week",
      target: "7 sessions per week (daily practice)",
      tracking: "Digital meditation app logs and meditation journal entries",
      current: "0 sessions per week",
      progress: 0
    },
    {
      title: "Meditation Duration",
      description: "Length of each meditation session",
      target: "15 minutes per session by week 12",
      tracking: "Timer logs from meditation app",
      current: "0 minutes per session",
      progress: 0
    },
    {
      title: "Anxiety Reduction",
      description: "Self-reported anxiety levels on a 1-10 scale",
      target: "30% reduction from baseline",
      tracking: "Daily anxiety tracking journal with pre/post meditation ratings",
      current: "Baseline to be established in week 1",
      progress: 0
    }
  ];

  const resources = {
    tools: [
      "Meditation app (Headspace, Calm, or Insight Timer)",
      "Comfortable meditation cushion or chair",
      "Timer or meditation bell",
      "Meditation journal or tracking app",
      "Noise-cancelling headphones (optional)"
    ],
    skills: [
      "Basic breath awareness",
      "Body scanning techniques",
      "Ability to recognize thought patterns",
      "Self-compassion practices",
      "Time management for consistent practice"
    ],
    support: [
      "Meditation teacher or therapist for initial guidance",
      "Meditation group or community (in-person or online)",
      "Accountability partner for check-ins",
      "Access to guided meditation resources"
    ],
    budget: [
      "Meditation app subscription: ~$60-100/year",
      "Meditation cushion: ~$40-80 (one-time)",
      "Journal: ~$15-25 (one-time)",
      "Potential workshop or class fees: ~$50-200"
    ]
  };

  const risks = {
    obstacles: [
      {
        issue: "Inconsistent practice due to schedule changes",
        plan: "Identify 2-3 potential meditation times each day to provide flexibility. If morning session is missed, use lunch break or evening as backup."
      },
      {
        issue: "Difficulty maintaining focus during meditation",
        plan: "Start with guided meditations and gradually transition to unguided practice. Use shorter sessions when focus is challenging."
      },
      {
        issue: "Physical discomfort during longer sessions",
        plan: "Experiment with different postures and supports. Alternate between sitting, lying down, and walking meditation."
      },
      {
        issue: "Loss of motivation over time",
        plan: "Join a meditation community for support and accountability. Schedule weekly check-ins with accountability partner."
      },
      {
        issue: "Not noticing immediate benefits",
        plan: "Track both subjective well-being and objective metrics. Review progress monthly to observe gradual changes."
      }
    ]
  };

  const actionSteps = [
    {
      task: "Research and select meditation app",
      priority: "High",
      time: "2 hours",
      dependencies: "None",
      status: "Not started"
    },
    {
      task: "Set up meditation space at home",
      priority: "High",
      time: "1 hour",
      dependencies: "None",
      status: "Not started"
    },
    {
      task: "Create meditation schedule and set daily reminders",
      priority: "High",
      time: "30 minutes",
      dependencies: "None",
      status: "Not started"
    },
    {
      task: "Complete baseline anxiety assessment",
      priority: "High",
      time: "20 minutes",
      dependencies: "None",
      status: "Not started"
    },
    {
      task: "Establish meditation tracking system",
      priority: "Medium",
      time: "1 hour",
      dependencies: "Select meditation app",
      status: "Not started"
    },
    {
      task: "Research different meditation techniques",
      priority: "Medium",
      time: "2 hours",
      dependencies: "None",
      status: "Not started"
    },
    {
      task: "Connect with meditation community or group",
      priority: "Medium",
      time: "1 hour",
      dependencies: "None",
      status: "Not started"
    },
    {
      task: "Find accountability partner for check-ins",
      priority: "Medium",
      time: "1 hour",
      dependencies: "None",
      status: "Not started"
    },
    {
      task: "Schedule monthly progress reviews",
      priority: "Low",
      time: "30 minutes",
      dependencies: "Create meditation schedule",
      status: "Not started"
    }
  ];

  const calendarPlan = {
    dailySchedule: [
      { time: "7:00 AM", activity: "Morning meditation session (Mon-Fri)" },
      { time: "9:00 AM", activity: "Weekend meditation session (Sat-Sun)" },
      { time: "9:30 PM", activity: "Evening meditation alternative (if morning session missed)" }
    ],
    weeklyReviews: [
      { day: "Sunday", time: "6:00 PM", activity: "Weekly progress review and planning" }
    ],
    monthlyEvaluations: [
      { date: "May 31, 2025", activity: "Month 1 milestone evaluation" },
      { date: "June 30, 2025", activity: "Month 2 milestone evaluation" },
      { date: "July 24, 2025", activity: "Final goal evaluation" }
    ]
  };

  const alternativeScenarios = {
    timelines: [
      {
        type: "aggressive",
        deadline: "June 24, 2025 (8 weeks)",
        approach: "Accelerated progression with 5-min increments weekly, reaching 15-min sessions by week 3. Daily practice required from week 1 with twice daily sessions in later weeks.",
        pros: "Faster results, more intensive practice",
        cons: "Higher risk of burnout, less adaptation time"
      },
      {
        type: "realistic",
        deadline: "July 24, 2025 (12 weeks)",
        approach: "Gradual progression with consistent daily practice, increasing duration incrementally. Balance of guided and unguided meditation.",
        pros: "Sustainable approach, balanced progression",
        cons: "Moderate time investment"
      },
      {
        type: "conservative",
        deadline: "August 24, 2025 (16 weeks)",
        approach: "Slower progression focusing on consistency over intensity. Starting with 3 sessions/week, gradually building to daily practice over 6 weeks.",
        pros: "Higher likelihood of long-term adherence, reduced pressure",
        cons: "Delayed benefits, longer timeline"
      }
    ],
    altMetrics: [
      "Mindfulness assessment scores using validated scales",
      "Sleep quality improvement measured via sleep tracking",
      "Decreased stress response measured by heart rate variability"
    ],
    altResources: [
      "Free meditation apps instead of paid subscriptions",
      "Community meditation centers instead of home practice",
      "Reading materials instead of digital guidance"
    ]
  };

  const progressTracking = {
    daily: "Record meditation completion, duration, and anxiety levels (1-10 scale) in journal app",
    weekly: "Sunday review of meditation frequency, average duration, and anxiety trends",
    monthly: "Comprehensive assessment comparing current metrics to baseline and previous month",
    indicators: [
      "Consistent completion of 80%+ of planned sessions",
      "Gradual increase in meditation duration to target 15 minutes",
      "Downward trend in anxiety ratings over time",
      "Subjective improvements in stress management and emotional regulation"
    ]
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-900">SMART Goal Action Plan</h1>
        <p className="mt-4 text-lg text-gray-600">
          A comprehensive, structured approach to achieving your mindfulness meditation goal
        </p>
      </div>

      {/* Goal Statement Section */}
      <div className="mb-8 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div 
          className="flex justify-between items-center p-4 cursor-pointer hover:bg-gray-50"
          onClick={() => toggleSection('goal')}
        >
          <div className="flex items-center">
            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-100 text-blue-600 mr-4">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">1. Goal Statement</h2>
          </div>
          {expandedSections.goal ? (
            <ChevronUp className="h-5 w-5 text-gray-500" />
          ) : (
            <ChevronDown className="h-5 w-5 text-gray-500" />
          )}
        </div>
        
        {expandedSections.goal && (
          <div className="p-4 pt-0 border-t border-gray-200">
            <div className="bg-gray-50 p-4 rounded-lg mb-4">
              <p className="text-gray-800 font-medium">{goal.statement}</p>
            </div>
            
            <div className="space-y-4 mt-4">
              <div>
                <h3 className="font-medium text-gray-900">Why This Matters:</h3>
                <p className="text-gray-700 mt-1">{goal.why}</p>
              </div>
              <div>
                <h3 className="font-medium text-gray-900">Alignment With Broader Objectives:</h3>
                <p className="text-gray-700 mt-1">{goal.alignment}</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mt-4 text-sm">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <h4 className="font-medium text-blue-900 mb-1">Specific</h4>
                  <p className="text-blue-800">Daily mindfulness meditation practice</p>
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <h4 className="font-medium text-green-900 mb-1">Measurable</h4>
                  <p className="text-green-800">15 minutes per day, 30% anxiety reduction</p>
                </div>
                <div className="bg-yellow-50 p-3 rounded-lg">
                  <h4 className="font-medium text-yellow-900 mb-1">Achievable</h4>
                  <p className="text-yellow-800">Gradual progression from 5 to 15 minutes</p>
                </div>
                <div className="bg-purple-50 p-3 rounded-lg">
                  <h4 className="font-medium text-purple-900 mb-1">Relevant</h4>
                  <p className="text-purple-800">Improves mental health and wellbeing</p>
                </div>
                <div className="bg-red-50 p-3 rounded-lg">
                  <h4 className="font-medium text-red-900 mb-1">Time-bound</h4>
                  <p className="text-red-800">12 weeks (May 1 - July 24, 2025)</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Timeline Details */}
      <div className="mb-8 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div 
          className="flex justify-between items-center p-4 cursor-pointer hover:bg-gray-50"
          onClick={() => toggleSection('timeline')}
        >
          <div className="flex items-center">
            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-100 text-green-600 mr-4">
              <Calendar className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">2. Timeline Details</h2>
          </div>
          {expandedSections.timeline ? (
            <ChevronUp className="h-5 w-5 text-gray-500" />
          ) : (
            <ChevronDown className="h-5 w-5 text-gray-500" />
          )}
        </div>
        
        {expandedSections.timeline && (
          <div className="p-4 pt-0 border-t border-gray-200">
            <div className="mb-4 flex items-center">
              <Clock className="h-5 w-5 text-gray-500 mr-2" />
              <span className="text-lg font-medium text-gray-900">Final Deadline:</span>
              <span className="ml-2 text-lg font-bold text-blue-600">{timeline.finalDeadline}</span>
            </div>
            
            {/* Monthly Milestones */}
            <div className="mb-6">
              <h3 className="text-md font-medium text-gray-800 mb-2">Monthly Milestones:</h3>
              <div className="space-y-3">
                {timeline.monthlyMilestones.map((milestone, index) => (
                  <div key={index} className="flex">
                    <div className="relative mr-4">
                      <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center">
                        <span className="text-blue-600 font-medium">{index + 1}</span>
                      </div>
                      {index < timeline.monthlyMilestones.length - 1 && (
                        <div className="absolute top-12 bottom-0 left-6 w-px bg-blue-200 -mb-9"></div>
                      )}
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{milestone.month}</h4>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Weekly Targets */}
            <div className="mb-6">
              <h3 className="text-md font-medium text-gray-800 mb-2">Weekly Targets:</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <ul className="space-y-2">
                  {timeline.weeklyTargets.map((target, index) => (
                    <li key={index} className="flex items-start">
                      <ArrowRight className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{target}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            {/* Daily Actions */}
            <div>
              <h3 className="text-md font-medium text-gray-800 mb-2">Daily Actions:</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <ol className="space-y-2 list-decimal list-inside">
                  {timeline.dailyActions.map((action, index) => (
                    <li key={index} className="text-gray-700">{action}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Success Metrics */}
      <div className="mb-8 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div 
          className="flex justify-between items-center p-4 cursor-pointer hover:bg-gray-50"
          onClick={() => toggleSection('metrics')}
        >
          <div className="flex items-center">
            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-purple-100 text-purple-600 mr-4">
              <BarChart className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">3. Success Metrics</h2>
          </div>
          {expandedSections.metrics ? (
            <ChevronUp className="h-5 w-5 text-gray-500" />
          ) : (
            <ChevronDown className="h-5 w-5 text-gray-500" />
          )}
        </div>
        
        {expandedSections.metrics && (
          <div className="p-4 pt-0 border-t border-gray-200">
            <div className="space-y-6">
              {successMetrics.map((metric, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                  <div className="bg-gray-50 p-3 border-b border-gray-200">
                    <h3 className="font-medium text-gray-900">Metric {index + 1}: {metric.title}</h3>
                  </div>
                  <div className="p-4">
                    <p className="text-gray-700 mb-2">{metric.description}</p>
                    
                    <div className="flex flex-col space-y-1 mb-3">
                      <div className="flex">
                        <span className="font-medium text-gray-700 w-20">Target:</span>
                        <span className="text-gray-800">{metric.target}</span>
                      </div>
                      <div className="flex">
                        <span className="font-medium text-gray-700 w-20">Current:</span>
                        <span className="text-gray-800">{metric.current}</span>
                      </div>
                      <div className="flex">
                        <span className="font-medium text-gray-700 w-20">Tracking:</span>
                        <span className="text-gray-800">{metric.tracking}</span>
                      </div>
                    </div>
                    
                    <div className="mt-3">
                      <div className="flex justify-between mb-1">
                        <span className="text-xs text-gray-500">Progress</span>
                        <span className="text-xs text-gray-500">{metric.progress}%</span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full">
                        <div 
                          className="h-full bg-blue-600 rounded-full" 
                          style={{ width: `${metric.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      {/* Resource Requirements */}
      <div className="mb-8 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div 
          className="flex justify-between items-center p-4 cursor-pointer hover:bg-gray-50"
          onClick={() => toggleSection('resources')}
        >
          <div className="flex items-center">
            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-yellow-100 text-yellow-600 mr-4">
              <Bookmark className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">4. Resource Requirements</h2>
          </div>
          {expandedSections.resources ? (
            <ChevronUp className="h-5 w-5 text-gray-500" />
          ) : (
            <ChevronDown className="h-5 w-5 text-gray-500" />
          )}
        </div>
        
        {expandedSections.resources && (
          <div className="p-4 pt-0 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
              <div>
                <h3 className="font-medium text-gray-900 mb-2 flex items-center">
                  <span className="h-6 w-6 rounded-full bg-blue-100 text-blue-600 inline-flex items-center justify-center mr-2 text-sm">T</span>
                  Tools & Resources
                </h3>
                <ul className="space-y-1">
                  {resources.tools.map((tool, index) => (
                    <li key={index} className="flex items-start text-gray-700 text-sm py-1">
                      <ArrowRight className="h-4 w-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>{tool}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="font-medium text-gray-900 mb-2 flex items-center">
                  <span className="h-6 w-6 rounded-full bg-green-100 text-green-600 inline-flex items-center justify-center mr-2 text-sm">S</span>
                  Skills Required
                </h3>
                <ul className="space-y-1">
                  {resources.skills.map((skill, index) => (
                    <li key={index} className="flex items-start text-gray-700 text-sm py-1">
                      <ArrowRight className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium text-gray-900 mb-2 flex items-center">
                  <span className="h-6 w-6 rounded-full bg-purple-100 text-purple-600 inline-flex items-center justify-center mr-2 text-sm">P</span>
                  People & Support
                </h3>
                <ul className="space-y-1">
                  {resources.support.map((person, index) => (
                    <li key={index} className="flex items-start text-gray-700 text-sm py-1">
                      <ArrowRight className="h-4 w-4 text-purple-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>{person}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="font-medium text-gray-900 mb-2 flex items-center">
                  <span className="h-6 w-6 rounded-full bg-red-100 text-red-600 inline-flex items-center justify-center mr-2 text-sm">B</span>
                  Budget Considerations
                </h3>
                <ul className="space-y-1">
                  {resources.budget.map((item, index) => (
                    <li key={index} className="flex items-start text-gray-700 text-sm py-1">
                      <ArrowRight className="h-4 w-4 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Risk Mitigation */}
      <div className="mb-8 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div 
          className="flex justify-between items-center p-4 cursor-pointer hover:bg-gray-50"
          onClick={() => toggleSection('risks')}
        >
          <div className="flex items-center">
            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-red-100 text-red-600 mr-4">
              <AlertCircle className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">5. Risk Mitigation</h2>
          </div>
          {expandedSections.risks ? (
            <ChevronUp className="h-5 w-5 text-gray-500" />
          ) : (
            <ChevronDown className="h-5 w-5 text-gray-500" />
          )}
        </div>
        
        {expandedSections.risks && (
          <div className="p-4 pt-0 border-t border-gray-200">
            <div className="space-y-4">
              <h3 className="font-medium text-gray-900 mb-2">Potential Obstacles & Contingency Plans</h3>
              
              {risks.obstacles.map((obstacle, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                  <div className="bg-gray-50 p-3 border-b border-gray-200 flex items-center">
                    <XCircle className="h-5 w-5 text-red-500 mr-2" />
                    <h3 className="font-medium text-gray-900">{obstacle.issue}</h3>
                  </div>
                  <div className="p-3 flex">
                    <div className="w-8 flex-shrink-0 flex justify-center">
                      <div className="h-full w-0.5 bg-gray-200"></div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start">
                        <div className="mr-3 mt-1">
                          <div className="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </div>
                        </div>
                        <div className="text-gray-700">{obstacle.plan}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      {/* Action Steps */}
      <div className="mb-8 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div 
          className="flex justify-between items-center p-4 cursor-pointer hover:bg-gray-50"
          onClick={() => toggleSection('action')}
        >
          <div className="flex items-center">
            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-indigo-100 text-indigo-600 mr-4">
              <CheckCircle className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">6. Action Steps</h2>
          </div>
          {expandedSections.action ? (
            <ChevronUp className="h-5 w-5 text-gray-500" />
          ) : (
            <ChevronDown className="h-5 w-5 text-gray-500" />
          )}
        </div>
        
        {expandedSections.action && (
          <div className="p-4 pt-0 border-t border-gray-200">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Task</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time Estimate</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dependencies</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {actionSteps.map((step, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{step.task}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          step.priority === 'High' ? 'bg-red-100 text-red-800' :
                          step.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        }`}>
                          {step.priority}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{step.time}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{step.dependencies}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          step.status === 'Completed' ? 'bg-green-100 text-green-800' :
                          step.status === 'In progress' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {step.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      
      {/* Calendar Integration */}
      <div className="mb-8 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div 
          className="flex justify-between items-center p-4 cursor-pointer hover:bg-gray-50"
          onClick={() => toggleSection('calendar')}
        >
          <div className="flex items-center">
            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-teal-100 text-teal-600 mr-4">
              <Calendar className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">7. Calendar Integration</h2>
          </div>
          {expandedSections.calendar ? (
            <ChevronUp className="h-5 w-5 text-gray-500" />
          ) : (
            <ChevronDown className="h-5 w-5 text-gray-500" />
          )}
        </div>
        
        {expandedSections.calendar && (
          <div className="p-4 pt-0 border-t border-gray-200">
            {/* Daily Schedule */}
            <div className="mb-6">
              <h3 className="font-medium text-gray-900 mb-2 flex items-center">
                <Clock className="h-5 w-5 text-gray-500 mr-2" />
                Daily Schedule
              </h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="space-y-2">
                  {calendarPlan.dailySchedule.map((item, index) => (
                    <div key={index} className="flex items-center p-2 border-b border-gray-200 last:border-0">
                      <div className="w-24 font-medium text-gray-700">{item.time}</div>
                      <div className="flex-1 text-gray-600">{item.activity}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Weekly Reviews */}
            <div className="mb-6">
              <h3 className="font-medium text-gray-900 mb-2 flex items-center">
                <Calendar className="h-5 w-5 text-gray-500 mr-2" />
                Weekly Reviews
              </h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="space-y-2">
                  {calendarPlan.weeklyReviews.map((item, index) => (
                    <div key={index} className="flex items-center p-2">
                      <div className="w-32 font-medium text-gray-700">{item.day}, {item.time}</div>
                      <div className="flex-1 text-gray-600">{item.activity}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Monthly Evaluations */}
            <div>
              <h3 className="font-medium text-gray-900 mb-2 flex items-center">
                <FileText className="h-5 w-5 text-gray-500 mr-2" />
                Monthly Evaluations
              </h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="space-y-2">
                  {calendarPlan.monthlyEvaluations.map((item, index) => (
                    <div key={index} className="flex items-center p-2 border-b border-gray-200 last:border-0">
                      <div className="w-32 font-medium text-gray-700">{item.date}</div>
                      <div className="flex-1 text-gray-600">{item.activity}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Alternative Scenarios */}
      <div className="mb-8 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div 
          className="flex justify-between items-center p-4 cursor-pointer hover:bg-gray-50"
          onClick={() => toggleSection('alternatives')}
        >
          <div className="flex items-center">
            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-orange-100 text-orange-600 mr-4">
              <ArrowRight className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">8. Alternative Scenarios</h2>
          </div>
          {expandedSections.alternatives ? (
            <ChevronUp className="h-5 w-5 text-gray-500" />
          ) : (
            <ChevronDown className="h-5 w-5 text-gray-500" />
          )}
        </div>
        
        {expandedSections.alternatives && (
          <div className="p-4 pt-0 border-t border-gray-200">
            <div className="mb-6">
              <h3 className="font-medium text-gray-900 mb-3">Timeline Alternatives</h3>
              
              <div className="flex mb-4 bg-gray-100 rounded-lg p-1">
                <button
                  className={`flex-1 py-2 text-sm font-medium rounded-md ${
                    selectedTimeline === 'aggressive' 
                      ? 'bg-white shadow text-blue-700' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                  onClick={() => setSelectedTimeline('aggressive')}
                >
                  Aggressive
                </button>
                <button
                  className={`flex-1 py-2 text-sm font-medium rounded-md ${
                    selectedTimeline === 'realistic' 
                      ? 'bg-white shadow text-blue-700' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                  onClick={() => setSelectedTimeline('realistic')}
                >
                  Realistic
                </button>
                <button
                  className={`flex-1 py-2 text-sm font-medium rounded-md ${
                    selectedTimeline === 'conservative' 
                      ? 'bg-white shadow text-blue-700' 
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                  onClick={() => setSelectedTimeline('conservative')}
                >
                  Conservative
                </button>
              </div>
              
              {alternativeScenarios.timelines.filter(t => t.type === selectedTimeline).map((timeline, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-3">
                    <h4 className="font-medium text-gray-900">{timeline.type.charAt(0).toUpperCase() + timeline.type.slice(1)} Timeline</h4>
                    <span className="text-sm font-medium text-blue-700">{timeline.deadline}</span>
                  </div>
                  <p className="text-gray-700 mb-3">{timeline.approach}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                    <div className="bg-green-50 p-3 rounded-md">
                      <h5 className="font-medium text-green-900 mb-1 flex items-center">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Pros
                      </h5>
                      <p className="text-green-800">{timeline.pros}</p>
                    </div>
                    <div className="bg-red-50 p-3 rounded-md">
                      <h5 className="font-medium text-red-900 mb-1 flex items-center">
                        <XCircle className="h-4 w-4 mr-1" />
                        Cons
                      </h5>
                      <p className="text-red-800">{timeline.cons}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Alternative Success Metrics</h3>
                <ul className="bg-gray-50 rounded-lg p-4 space-y-2">
                  {alternativeScenarios.altMetrics.map((metric, index) => (
                    <li key={index} className="flex items-start">
                      <ArrowRight className="h-4 w-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{metric}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Alternative Resources</h3>
                <ul className="bg-gray-50 rounded-lg p-4 space-y-2">
                  {alternativeScenarios.altResources.map((resource, index) => (
                    <li key={index} className="flex items-start">
                      <ArrowRight className="h-4 w-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{resource}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Progress Tracking */}
      <div className="mb-8 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div 
          className="flex justify-between items-center p-4 cursor-pointer hover:bg-gray-50"
          onClick={() => toggleSection('tracking')}
        >
          <div className="flex items-center">
            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-pink-100 text-pink-600 mr-4">
              <CheckCircle className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">9. Progress Tracking</h2>
          </div>
          {expandedSections.tracking ? (
            <ChevronUp className="h-5 w-5 text-gray-500" />
          ) : (
            <ChevronDown className="h-5 w-5 text-gray-500" />
          )}
        </div>
        
        {expandedSections.tracking && (
          <div className="p-4 pt-0 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-medium text-blue-900 mb-2">Daily Tracking</h3>
                <p className="text-blue-800 text-sm">{progressTracking.daily}</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-medium text-green-900 mb-2">Weekly Review</h3>
                <p className="text-green-800 text-sm">{progressTracking.weekly}</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-medium text-purple-900 mb-2">Monthly Assessment</h3>
                <p className="text-purple-800 text-sm">{progressTracking.monthly}</p>
              </div>
            </div>
            
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Success Indicators</h3>
              <div className="bg-gray-50 p-4 rounded-lg">
                <ul className="space-y-2">
                  {progressTracking.indicators.map((indicator, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{indicator}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Summary Section */}
      <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
        <h2 className="text-lg font-semibold text-blue-900 mb-3">SMART Goal Summary</h2>
        <p className="text-blue-800 mb-4">
          This comprehensive action plan establishes a structured approach to developing a daily mindfulness meditation practice. By following the timeline, tracking metrics, and implementing the strategies outlined, you'll gradually build this habit while addressing potential obstacles.
        </p>
        <div className="flex justify-between flex-wrap gap-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center">
            <Calendar className="h-5 w-5 mr-2" />
            Add to Calendar
          </button>
          <button className="px-4 py-2 border border-blue-700 text-blue-700 rounded-lg hover:bg-blue-50 flex items-center">
            <FileText className="h-5 w-5 mr-2" />
            Export Plan
          </button>
        </div>
      </div>
    </div>
  );
}

export default SmartGoalActionPlan;