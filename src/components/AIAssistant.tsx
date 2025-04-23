import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, ChevronDown, ChevronUp, Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  content: string;
  timestamp: Date;
}

export function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      content: 'Hi there! I\'m your therapy assistant. How can I help you today?',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleOpen = () => {
    setIsOpen(!isOpen);
    if (!isOpen && input === '') {
      setIsExpanded(false);
    }
  };

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const handleSend = () => {
    if (input.trim() === '') return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      content: input,
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate bot thinking and responding
    setTimeout(() => {
      const botResponse = generateResponse(input);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        content: botResponse,
        timestamp: new Date(),
      };
      
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const generateResponse = (userInput: string): string => {
    const userInputLower = userInput.toLowerCase();
    
    // Simple pattern matching for responses
    if (userInputLower.includes('hello') || userInputLower.includes('hi')) {
      return 'Hello! How can I assist with your therapy journey today?';
    } else if (userInputLower.includes('goal') || userInputLower.includes('goals')) {
      return 'Setting SMART goals is important for your therapy progress. Would you like to create a new goal or review your existing ones?';
    } else if (userInputLower.includes('stress') || userInputLower.includes('anxiety')) {
      return 'I notice you mentioned feeling stressed. Have you tried the deep breathing exercise we discussed? Remember to breathe in for 4 counts, hold for 2, and exhale for 6.';
    } else if (userInputLower.includes('mindful') || userInputLower.includes('meditation')) {
      return 'Mindfulness practice can be very beneficial. Try focusing on your breath for just 5 minutes today - notice the sensation of breathing without judgment.';
    } else if (userInputLower.includes('thank')) {
      return 'You\'re welcome! I\'m here to support you whenever you need assistance.';
    } else if (userInputLower.includes('help')) {
      return 'I can help with therapy resources, goal tracking, mindfulness exercises, and connecting with your support group. What would you like to know more about?';
    } else if (userInputLower.includes('sad') || userInputLower.includes('depress')) {
      return 'I\'m sorry to hear you\'re feeling down. Remember that it\'s okay to have these feelings. Would it help to connect with someone from your support group?';
    } else if (userInputLower.includes('exercise') || userInputLower.includes('physical')) {
      return 'Physical activity is great for mental health. Even a short 10-minute walk can help improve your mood through the release of endorphins.';
    } else if (userInputLower.includes('sleep') || userInputLower.includes('tired')) {
      return 'Good sleep is essential for mental health. Try to maintain a consistent sleep schedule and avoid screens an hour before bedtime.';
    } else {
      const genericResponses = [
        'That\'s an interesting point. Would you like to explore this further in your next group session?',
        'Thank you for sharing. How can I help you with this today?',
        'I understand. Is there a specific way you\'d like support with this?',
        'I\'m here to assist you with your therapy journey. Would you like some resources on this topic?',
        'That\'s valuable insight. Would you like to set a reminder to discuss this with your therapist?'
      ];
      return genericResponses[Math.floor(Math.random() * genericResponses.length)];
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className={`bg-white rounded-lg shadow-lg mb-2 flex flex-col ${
              isExpanded ? 'w-80 h-96' : 'w-64 h-64'
            }`}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="bg-blue-600 text-white p-3 rounded-t-lg flex justify-between items-center">
              <div className="flex items-center">
                <Sparkles className="h-5 w-5 mr-2" />
                <span className="font-medium">Therapy Assistant</span>
              </div>
              <div className="flex items-center space-x-1">
                <button 
                  onClick={toggleExpanded} 
                  className="text-white p-1 hover:bg-blue-500 rounded"
                >
                  {isExpanded ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
                </button>
                <button 
                  onClick={toggleOpen} 
                  className="text-white p-1 hover:bg-blue-500 rounded"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-3 bg-gray-50">
              {messages.map((message) => (
                <div 
                  key={message.id} 
                  className={`mb-3 ${
                    message.sender === 'bot' ? 'flex justify-start' : 'flex justify-end'
                  }`}
                >
                  <div 
                    className={`rounded-lg p-2 max-w-[80%] ${
                      message.sender === 'bot' 
                        ? 'bg-blue-100 text-gray-800' 
                        : 'bg-blue-600 text-white'
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start mb-3">
                  <div className="bg-gray-200 rounded-lg p-2">
                    <div className="flex items-center space-x-1">
                      <div className="h-2 w-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="h-2 w-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="h-2 w-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            
            <div className="p-3 border-t border-gray-200">
              <div className="flex">
                <input
                  ref={inputRef}
                  type="text"
                  placeholder="Type your message..."
                  className="flex-1 border border-gray-300 rounded-l-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyPress}
                />
                <button
                  onClick={handleSend}
                  disabled={input.trim() === '' || isTyping}
                  className={`bg-blue-600 text-white rounded-r-lg px-3 py-2 hover:bg-blue-700 focus:outline-none ${
                    input.trim() === '' || isTyping ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <motion.button
        onClick={toggleOpen}
        className={`rounded-full ${isOpen ? 'bg-blue-700' : 'bg-blue-600'} text-white p-3 shadow-lg hover:bg-blue-700 transition-colors`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Bot className="h-6 w-6" />
      </motion.button>
    </div>
  );
}