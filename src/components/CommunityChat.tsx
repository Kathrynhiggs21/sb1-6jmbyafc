import React, { useState, useRef, useEffect } from 'react';
import { SendHorizontal, Smile, Paperclip, Image as ImageIcon, AlertCircle, Heart, MessageSquare, Share2, User, Users, Info, Lock, Calendar, X, ArrowRight, UserPlus, Link as LinkIcon, Settings, BookOpen, Bell, Smartphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { sendCommunityMessageSMS } from '../services/smsService';

interface Message {
  id: string;
  sender: {
    id: string;
    name: string;
    avatar: string;
  };
  content: string;
  timestamp: string;
  reactions: {
    type: string;
    count: number;
    reacted: boolean;
  }[];
  replies?: Message[];
  attachments?: {
    type: 'image' | 'file' | 'link';
    url: string;
    name?: string;
    preview?: string;
  }[];
}

interface GroupMember {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'away';
  lastActive?: string;
  role?: 'admin' | 'moderator' | 'member';
  phone?: string;
  smsEnabled?: boolean;
}

export function CommunityChat() {
  const navigate = useNavigate();
  const { session } = useAuth();
  
  // Initialize with an empty array and then set the actual initial state
  const [messages, setMessages] = useState<Message[]>([]);
  
  // Set initial messages in useEffect
  useEffect(() => {
    const initialMessages: Message[] = [
      {
        id: '1',
        sender: {
          id: '2',
          name: 'Sarah Johnson',
          avatar: 'https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
        },
        content: 'Hi everyone! How is everyone doing with the mindfulness exercises we discussed last week?',
        timestamp: '2025-02-02T09:32:00.000Z',
        reactions: [
          { type: '❤️', count: 3, reacted: true },
          { type: '👍', count: 2, reacted: false },
        ],
      },
      {
        id: '2',
        sender: {
          id: '3',
          name: 'Michael Chen',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
        },
        content: "I've been practicing the breathing technique daily and it's really helping with my anxiety. Anyone else having positive experiences?",
        timestamp: '2025-02-02T09:40:00.000Z',
        reactions: [
          { type: '❤️', count: 5, reacted: false },
          { type: '👏', count: 3, reacted: true },
        ],
      },
      {
        id: '3',
        sender: {
          id: '4',
          name: 'Emma Wilson',
          avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
        },
        content: "I've been struggling to maintain consistency with the exercises. Any tips for building this into a daily routine?",
        timestamp: '2025-02-02T10:05:00.000Z',
        reactions: [
          { type: '🤔', count: 2, reacted: false },
          { type: '❤️', count: 1, reacted: false },
        ],
      },
      {
        id: '4',
        sender: {
          id: '1',
          name: 'Jamie Smith',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
        },
        content: "I found setting a specific time each day helped me. I do mine right after breakfast, and it's become part of my morning routine now.",
        timestamp: '2025-02-02T10:15:00.000Z',
        reactions: [
          { type: '👍', count: 4, reacted: false },
          { type: '💡', count: 3, reacted: false },
        ],
      },
      {
        id: '5',
        sender: {
          id: '5',
          name: 'David Garcia',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
        },
        content: 'Has anyone tried the guided meditation resources I shared in the last session? Would love to hear your thoughts.',
        timestamp: '2025-02-02T10:30:00.000Z',
        reactions: [
          { type: '👋', count: 1, reacted: false },
        ],
        attachments: [
          {
            type: 'link',
            url: 'https://mindfulnessresources.org/guided-sessions',
            name: 'Guided Meditation Resources',
            preview: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
          }
        ],
      },
    ];
    
    setMessages(initialMessages);
  }, []);

  const [currentMessage, setCurrentMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showAttachmentOptions, setShowAttachmentOptions] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);
  const [showMembersList, setShowMembersList] = useState(true);
  const [activeThreadMessage, setActiveThreadMessage] = useState<Message | null>(null);
  const [showSMSSettings, setShowSMSSettings] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  const members: GroupMember[] = [
    {
      id: '1',
      name: 'Jamie Smith',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
      status: 'online',
      role: 'member',
      phone: '+1234567890',
      smsEnabled: true
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      avatar: 'https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
      status: 'online',
      role: 'admin',
      phone: '+1987654321',
      smsEnabled: true
    },
    {
      id: '3',
      name: 'Michael Chen',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
      status: 'online',
      role: 'member',
      phone: '+1555123456',
      smsEnabled: false
    },
    {
      id: '4',
      name: 'Emma Wilson',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
      status: 'away',
      lastActive: '15m ago',
      role: 'member',
      phone: '+1888777666',
      smsEnabled: true
    },
    {
      id: '5',
      name: 'David Garcia',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
      status: 'offline',
      lastActive: '2h ago',
      role: 'moderator',
      phone: '+1222333444',
      smsEnabled: false
    },
    {
      id: '6',
      name: 'Lisa Wong',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
      status: 'offline',
      lastActive: '1d ago',
      role: 'member',
      phone: '+1777888999',
      smsEnabled: true
    },
  ];

  // Auto scroll to bottom when new messages are added
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (currentMessage.trim() === '') return;

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: {
        id: session.user?.id || '1', // Use actual user ID if available
        name: session.profile?.full_name || 'Jamie Smith',
        avatar: session.profile?.avatar_url || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
      },
      content: currentMessage,
      timestamp: new Date().toISOString(),
      reactions: [],
    };

    if (activeThreadMessage) {
      // Add reply to thread
      setMessages(prevMessages => 
        prevMessages.map(msg => 
          msg.id === activeThreadMessage.id 
            ? { 
                ...msg, 
                replies: [...(msg.replies || []), newMessage] 
              }
            : msg
        )
      );
    } else {
      // Add new message
      setMessages(prevMessages => [...prevMessages, newMessage]);
      
      // Send SMS notifications for community messages
      try {
        // Only broadcast group messages, not thread replies
        await sendCommunityMessageSMS({
          body: `${session.profile?.full_name || 'A user'} in theCenter Support: "${currentMessage.substring(0, 100)}${currentMessage.length > 100 ? '...' : ''}"`,
        });
      } catch (error) {
        console.error('Error sending SMS notifications:', error);
      }
    }

    setCurrentMessage('');
    setShowEmojiPicker(false);
    setShowAttachmentOptions(false);

    // Focus back on input after sending
    setTimeout(() => {
      messageInputRef.current?.focus();
    }, 0);
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleReaction = (messageId: string, reactionType: string) => {
    setMessages(prevMessages => 
      prevMessages.map(msg => 
        msg.id === messageId 
          ? { 
              ...msg, 
              reactions: msg.reactions.map(reaction => 
                reaction.type === reactionType 
                  ? { ...reaction, count: reaction.reacted ? reaction.count - 1 : reaction.count + 1, reacted: !reaction.reacted }
                  : reaction
              )
            }
          : msg
      )
    );
  };

  const toggleThread = (message: Message | null) => {
    setActiveThreadMessage(message);
  };

  const onEmojiSelect = (emoji: string) => {
    setCurrentMessage(prev => prev + emoji);
    setShowEmojiPicker(false);
  };

  // Function to auto-resize textarea
  const autoResizeTextArea = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const textarea = e.target;
    textarea.style.height = 'auto';
    textarea.style.height = `${textarea.scrollHeight}px`;
  };

  const getOnlineCount = () => {
    return members.filter(member => member.status === 'online').length;
  };
  
  const getSmsEnabledCount = () => {
    return members.filter(member => member.smsEnabled).length;
  };

  // Mock emojis for the picker
  const emojis = ['❤️', '👍', '👏', '🎉', '🙌', '😊', '🤔', '👋', '💡', '✨', '🌟', '👀', '💯'];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      {showSidebar && (
        <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
          {/* Group Info */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">theCenter Support</h2>
              <div className="flex">
                <button
                  onClick={() => setShowSidebar(false)}
                  className="p-1 text-gray-500 hover:text-gray-700 rounded-full"
                >
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="mt-2 flex items-center text-sm text-gray-600">
              <Lock className="h-4 w-4 mr-1" />
              <span>Private Group</span>
              {/* SMS badge */}
              <div className="ml-2 flex items-center bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full text-xs">
                <Smartphone className="h-3 w-3 mr-1" />
                <span>{getSmsEnabledCount()} SMS</span>
              </div>
            </div>
          </div>

          {/* Reference Link */}
          <div className="p-4 border-b border-gray-200 bg-blue-50">
            <button
              onClick={() => navigate('/reference')}
              className="flex items-center w-full hover:bg-blue-100 p-2 rounded-md transition-colors"
            >
              <BookOpen className="h-5 w-5 text-blue-600 mr-2" />
              <div className="text-left">
                <p className="font-medium text-gray-900">theCenter Reference</p>
                <p className="text-xs text-gray-600">Therapy and mental health resources</p>
              </div>
            </button>
          </div>

          {/* Members Section */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-4 border-b border-gray-200">
              <button
                onClick={() => setShowMembersList(!showMembersList)}
                className="flex items-center justify-between w-full text-left"
              >
                <div className="flex items-center text-gray-900">
                  <Users className="h-4 w-4 mr-2" />
                  <span className="font-medium">Members</span>
                  <span className="ml-2 text-sm text-gray-500">({members.length})</span>
                </div>
                <div className="text-gray-500 text-xs">
                  {getOnlineCount()} online
                </div>
              </button>
            </div>

            {showMembersList && (
              <div className="p-2">
                {members.map(member => (
                  <div key={member.id} className="flex items-center p-2 hover:bg-gray-50 rounded-md">
                    <div className="relative">
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="h-8 w-8 rounded-full"
                      />
                      <span
                        className={`absolute bottom-0 right-0 block h-2 w-2 rounded-full ring-1 ring-white ${
                          member.status === 'online'
                            ? 'bg-green-400'
                            : member.status === 'away'
                            ? 'bg-yellow-400'
                            : 'bg-gray-400'
                        }`}
                      />
                    </div>
                    <div className="ml-3 flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-900">{member.name}</p>
                        <div className="flex items-center">
                          {member.smsEnabled && (
                            <span className="text-xs text-blue-500 mr-1">
                              <Smartphone className="h-3 w-3" />
                            </span>
                          )}
                          {member.role && member.role !== 'member' && (
                            <span className="text-xs text-gray-500 capitalize">{member.role}</span>
                          )}
                        </div>
                      </div>
                      {member.status !== 'online' && member.lastActive && (
                        <p className="text-xs text-gray-500">
                          Last active {member.lastActive}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
                <div className="mt-2 p-2">
                  <button onClick={() => setShowSMSSettings(true)} className="flex items-center justify-center w-full p-2 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50">
                    <Smartphone className="h-4 w-4 mr-2" />
                    Manage SMS Settings
                  </button>
                </div>
              </div>
            )}

            {/* Group Events Section */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center text-gray-900">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span className="font-medium">Upcoming Sessions</span>
                </div>
              </div>
            </div>
            <div className="p-2">
              <div className="p-3 bg-blue-50 rounded-md mb-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-medium text-gray-900">Group Therapy</h4>
                    <p className="text-sm text-gray-600">Today at 2:00 PM</p>
                  </div>
                  <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">Coming up</span>
                </div>
              </div>
              <div className="p-3 bg-gray-50 rounded-md">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-medium text-gray-900">Mindfulness Workshop</h4>
                    <p className="text-sm text-gray-600">Tomorrow at 10:00 AM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Group Settings */}
          <div className="p-4 border-t border-gray-200">
            <button className="flex items-center text-gray-700 hover:text-gray-900">
              <Settings className="h-4 w-4 mr-2" />
              <span>Group Settings</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="bg-white border-b border-gray-200 py-3 px-4 flex items-center justify-between">
          <div className="flex items-center">
            {!showSidebar && (
              <button
                onClick={() => setShowSidebar(true)}
                className="p-1 mr-3 text-gray-500 hover:text-gray-700 rounded-full"
              >
                <Users className="h-5 w-5" />
              </button>
            )}
            <h2 className="text-lg font-semibold text-gray-900">theCenter Support</h2>
            <div className="ml-3 flex items-center">
              <span className="inline-block h-2 w-2 bg-green-400 rounded-full mr-1"></span>
              <span className="text-sm text-gray-600">{getOnlineCount()} online</span>
              <span className="mx-2">•</span>
              <span className="flex items-center text-sm text-blue-600">
                <Smartphone className="h-4 w-4 mr-1" />
                <span>{getSmsEnabledCount()} SMS enabled</span>
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="p-2 text-gray-500 hover:text-gray-700 rounded-full">
              <Info className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
          {activeThreadMessage ? (
            <div className="bg-white rounded-lg shadow-sm mb-4 p-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-medium text-gray-900">Thread</h3>
                <button 
                  onClick={() => toggleThread(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-3 bg-gray-50 rounded-md mb-4">
                <div className="flex items-start">
                  <img
                    src={activeThreadMessage.sender.avatar}
                    alt={activeThreadMessage.sender.name}
                    className="h-8 w-8 rounded-full mr-3"
                  />
                  <div className="flex-1">
                    <div className="flex items-baseline">
                      <span className="font-medium text-gray-900 mr-2">
                        {activeThreadMessage.sender.name}
                      </span>
                      <span className="text-xs text-gray-500">
                        {formatTime(activeThreadMessage.timestamp)}
                      </span>
                    </div>
                    <div className="mt-1 text-gray-800">{activeThreadMessage.content}</div>
                  </div>
                </div>
              </div>
              
              {/* Thread Replies */}
              <div className="space-y-4 mb-4 max-h-96 overflow-y-auto">
                {(activeThreadMessage.replies || []).map((reply) => (
                  <div key={reply.id} className="flex items-start">
                    <img
                      src={reply.sender.avatar}
                      alt={reply.sender.name}
                      className="h-8 w-8 rounded-full mr-3"
                    />
                    <div className="flex-1">
                      <div className="flex items-baseline">
                        <span className="font-medium text-gray-900 mr-2">
                          {reply.sender.name}
                        </span>
                        <span className="text-xs text-gray-500">
                          {formatTime(reply.timestamp)}
                        </span>
                      </div>
                      <div className="mt-1 text-gray-800">{reply.content}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            // Display regular messages
            <div className="space-y-4">
              {messages.map((message, index) => {
                // Check if we need to show date separator
                const showDateHeader =
                  index === 0 ||
                  formatDate(messages[index - 1].timestamp) !== formatDate(message.timestamp);
                
                return (
                  <React.Fragment key={message.id}>
                    {showDateHeader && (
                      <div className="flex items-center my-6">
                        <div className="flex-1 border-t border-gray-200"></div>
                        <div className="mx-4 text-sm font-medium text-gray-500">
                          {formatDate(message.timestamp)}
                        </div>
                        <div className="flex-1 border-t border-gray-200"></div>
                      </div>
                    )}
                    <div className="flex items-start group">
                      <img
                        src={message.sender.avatar}
                        alt={message.sender.name}
                        className="h-10 w-10 rounded-full mr-3"
                      />
                      <div className="flex-1">
                        <div className="flex items-baseline">
                          <span className="font-medium text-gray-900 mr-2">
                            {message.sender.name}
                          </span>
                          <span className="text-xs text-gray-500">
                            {formatTime(message.timestamp)}
                          </span>
                        </div>
                        <div className="mt-1 text-gray-800">{message.content}</div>
                        
                        {/* Attachments */}
                        {message.attachments && message.attachments.length > 0 && (
                          <div className="mt-2 space-y-2">
                            {message.attachments.map((attachment, i) => (
                              <div 
                                key={i}
                                className="border border-gray-200 rounded-md overflow-hidden max-w-md"
                              >
                                {attachment.type === 'image' && (
                                  <img 
                                    src={attachment.url} 
                                    alt={attachment.name || 'Attachment'} 
                                    className="w-full h-auto max-h-60 object-cover"
                                  />
                                )}
                                
                                {attachment.type === 'link' && (
                                  <a 
                                    href={attachment.url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex items-start p-3 hover:bg-gray-50"
                                  >
                                    {attachment.preview && (
                                      <img 
                                        src={attachment.preview} 
                                        alt="" 
                                        className="w-16 h-16 object-cover rounded mr-3"
                                      />
                                    )}
                                    <div>
                                      <div className="font-medium text-blue-600">
                                        {attachment.name || attachment.url}
                                      </div>
                                      <div className="text-xs text-gray-500 truncate">
                                        {attachment.url}
                                      </div>
                                    </div>
                                  </a>
                                )}
                                
                                {attachment.type === 'file' && (
                                  <div className="flex items-center p-3">
                                    <div className="p-2 bg-gray-100 rounded mr-3">
                                      <ImageIcon className="h-5 w-5 text-gray-500" />
                                    </div>
                                    <div className="flex-1 overflow-hidden">
                                      <div className="font-medium text-gray-900 truncate">
                                        {attachment.name || 'File'}
                                      </div>
                                      <div className="text-xs text-gray-500">
                                        <a 
                                          href={attachment.url}
                                          className="text-blue-600 hover:underline"
                                          target="_blank" 
                                          rel="noopener noreferrer"
                                        >
                                          Download
                                        </a>
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                        
                        {/* Reactions */}
                        {message.reactions.length > 0 && (
                          <div className="mt-2 flex flex-wrap gap-1">
                            {message.reactions.map((reaction, i) => (
                              <button
                                key={i}
                                onClick={() => toggleReaction(message.id, reaction.type)}
                                className={`inline-flex items-center px-2 py-1 rounded-full text-xs ${
                                  reaction.reacted
                                    ? 'bg-blue-100 text-blue-800'
                                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                                }`}
                              >
                                <span className="mr-1">{reaction.type}</span>
                                <span>{reaction.count}</span>
                              </button>
                            ))}
                          </div>
                        )}
                        
                        {/* Message Actions */}
                        <div className="mt-1 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-2">
                          <button 
                            className="text-gray-500 hover:text-gray-700 text-xs flex items-center"
                            onClick={() => toggleReaction(message.id, '❤️')}
                          >
                            <Heart className="h-3 w-3 mr-1" />
                            <span>React</span>
                          </button>
                          <button 
                            className="text-gray-500 hover:text-gray-700 text-xs flex items-center"
                            onClick={() => toggleThread(message)}
                          >
                            <MessageSquare className="h-3 w-3 mr-1" />
                            <span>Reply</span>
                          </button>
                          <button className="text-gray-500 hover:text-gray-700 text-xs flex items-center">
                            <Share2 className="h-3 w-3 mr-1" />
                            <span>Share</span>
                          </button>
                          <button className="text-gray-500 hover:text-gray-700 text-xs flex items-center">
                            <Bell className="h-3 w-3 mr-1" />
                            <span>Get SMS</span>
                          </button>
                        </div>
                        
                        {/* Thread Preview */}
                        {message.replies && message.replies.length > 0 && (
                          <button
                            onClick={() => toggleThread(message)}
                            className="mt-2 text-sm text-blue-600 hover:text-blue-800 flex items-center"
                          >
                            <MessageSquare className="h-4 w-4 mr-1" />
                            <span>{message.replies.length} {message.replies.length === 1 ? 'reply' : 'replies'}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </React.Fragment>
                );
              })}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="bg-white border-t border-gray-200 p-4">
          {activeThreadMessage ? (
            <div className="text-sm text-gray-600 mb-2">
              Replying to thread from <span className="font-medium">{activeThreadMessage.sender.name}</span>
            </div>
          ) : null}
          
          <div className="flex items-end">
            <div className="flex-1 relative">
              <textarea
                ref={messageInputRef}
                value={currentMessage}
                onChange={(e) => {
                  setCurrentMessage(e.target.value);
                  autoResizeTextArea(e);
                }}
                onKeyDown={handleKeyPress}
                placeholder={`Message ${activeThreadMessage ? 'thread' : 'theCenter Support'}...`}
                className="w-full border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 p-3 max-h-32 resize-none"
                rows={1}
              />
              
              <div className="absolute bottom-2 right-2 flex space-x-1">
                <button
                  onClick={() => {
                    setShowEmojiPicker(!showEmojiPicker);
                    setShowAttachmentOptions(false);
                  }}
                  className="p-1 text-gray-500 hover:text-gray-700 rounded-full"
                >
                  <Smile className="h-5 w-5" />
                </button>
                <button
                  onClick={() => {
                    setShowAttachmentOptions(!showAttachmentOptions);
                    setShowEmojiPicker(false);
                  }}
                  className="p-1 text-gray-500 hover:text-gray-700 rounded-full"
                >
                  <Paperclip className="h-5 w-5" />
                </button>
              </div>
              
              {/* Emoji Picker */}
              {showEmojiPicker && (
                <div className="absolute bottom-12 right-0 bg-white shadow-lg rounded-lg border border-gray-200 p-2 w-64">
                  <div className="grid grid-cols-8 gap-1">
                    {emojis.map((emoji, index) => (
                      <button
                        key={index}
                        onClick={() => onEmojiSelect(emoji)}
                        className="p-1 text-xl hover:bg-gray-100 rounded"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Attachment Options */}
              {showAttachmentOptions && (
                <div className="absolute bottom-12 right-0 bg-white shadow-lg rounded-lg border border-gray-200 p-2 w-48">
                  <button className="flex items-center p-2 w-full text-left hover:bg-gray-100 rounded">
                    <ImageIcon className="h-5 w-5 mr-2 text-blue-500" />
                    <span>Image</span>
                  </button>
                  <button className="flex items-center p-2 w-full text-left hover:bg-gray-100 rounded">
                    <Paperclip className="h-5 w-5 mr-2 text-green-500" />
                    <span>File</span>
                  </button>
                  <button className="flex items-center p-2 w-full text-left hover:bg-gray-100 rounded">
                    <LinkIcon className="h-5 w-5 mr-2 text-purple-500" />
                    <span>Link</span>
                  </button>
                </div>
              )}
            </div>
            
            <button
              onClick={handleSendMessage}
              disabled={!currentMessage.trim()}
              className={`ml-3 p-3 rounded-full ${
                currentMessage.trim()
                  ? 'bg-blue-600 hover:bg-blue-700 text-white'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <SendHorizontal className="h-5 w-5" />
            </button>
          </div>
          
          {/* Privacy Reminder */}
          <div className="mt-2 text-xs text-gray-500 flex items-center">
            <AlertCircle className="h-3 w-3 mr-1" />
            <span>All messages in this group are private and secure</span>
          </div>
        </div>
      </div>
      
      {/* SMS Settings Modal */}
      {showSMSSettings && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-gray-900">SMS Notification Settings</h3>
                <button 
                  onClick={() => setShowSMSSettings(false)}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="mb-6">
                <div className="flex items-center mb-3">
                  <Smartphone className="h-5 w-5 text-blue-600 mr-2" />
                  <p className="font-medium text-gray-900">SMS Notifications</p>
                </div>
                <p className="text-gray-600 text-sm mb-4">
                  Receive text message notifications when new messages are posted to this group. Message and data rates may apply.
                </p>
                
                <div className="bg-blue-50 p-4 rounded-lg mb-4">
                  <p className="text-sm text-blue-800">
                    Update your SMS settings in your profile to receive community messages on your phone.
                  </p>
                  <button 
                    onClick={() => {
                      navigate('/profile');
                      setShowSMSSettings(false);
                    }}
                    className="mt-2 text-sm text-blue-700 flex items-center hover:text-blue-800"
                  >
                    <Settings className="h-4 w-4 mr-1" />
                    Go to SMS Settings
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">Community Messages</p>
                      <p className="text-xs text-gray-500">Receive SMS when new messages are posted</p>
                    </div>
                    <div className="relative inline-flex items-center">
                      <input 
                        id="sms-community" 
                        type="checkbox"
                        className="sr-only"
                        checked={true} 
                        onChange={() => {}}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">Thread Replies</p>
                      <p className="text-xs text-gray-500">Receive SMS when someone replies to your thread</p>
                    </div>
                    <div className="relative inline-flex items-center">
                      <input 
                        id="sms-replies" 
                        type="checkbox"
                        className="sr-only"
                        checked={true} 
                        onChange={() => {}}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">Mentions</p>
                      <p className="text-xs text-gray-500">Receive SMS when you're mentioned in a message</p>
                    </div>
                    <div className="relative inline-flex items-center">
                      <input 
                        id="sms-mentions" 
                        type="checkbox"
                        className="sr-only"
                        checked={true} 
                        onChange={() => {}}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3">
                <button
                  onClick={() => setShowSMSSettings(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    // Save settings logic would go here
                    setShowSMSSettings(false);
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Save Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}