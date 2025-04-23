import React, { useState, useEffect } from 'react';
import { supabase } from '../services/supabaseClient';
import { Copy, Mail, CheckCircle, XCircle, AlertTriangle, UserPlus, Clipboard, RefreshCw } from 'lucide-react';

interface Invite {
  id: string;
  email: string;
  code: string;
  created_at: string;
  is_used: boolean;
  used_at: string | null;
  created_by: string;
  expires_at: string;
}

export function AdminInviteManager() {
  const [invites, setInvites] = useState<Invite[]>([]);
  const [newInviteEmail, setNewInviteEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Fetch invites
  const fetchInvites = async () => {
    try {
      setLoading(true);
      
      const { data, error } = await supabase
        .from('invites')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      
      setInvites(data || []);
    } catch (error: any) {
      console.error('Error fetching invites:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvites();
  }, []);

  // Generate a random invite code
  const generateInviteCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 8; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  };

  // Create a new invite
  const createInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newInviteEmail) {
      setError('Please enter an email address');
      return;
    }
    
    try {
      setLoading(true);
      setError(null);
      
      // Check if the email already has an unused invite
      const { data: existingInvites, error: checkError } = await supabase
        .from('invites')
        .select('*')
        .eq('email', newInviteEmail)
        .eq('is_used', false);
      
      if (checkError) throw checkError;
      
      if (existingInvites && existingInvites.length > 0) {
        setError('This email already has an unused invitation');
        return;
      }
      
      // Get the current user (admin)
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        setError('You must be logged in to create invites');
        return;
      }
      
      // Create the invite
      const inviteCode = generateInviteCode();
      const expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + 7); // Expires in 7 days
      
      const { data, error } = await supabase
        .from('invites')
        .insert({
          email: newInviteEmail,
          code: inviteCode,
          created_by: user.id,
          is_used: false,
          expires_at: expiresAt.toISOString()
        })
        .select();
      
      if (error) throw error;
      
      setSuccess(`Invitation created for ${newInviteEmail}`);
      setNewInviteEmail('');
      
      // Refresh the invites list
      fetchInvites();
    } catch (error: any) {
      console.error('Error creating invite:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Copy invite link to clipboard
  const copyInviteLink = (invite: Invite) => {
    const inviteLink = `${window.location.origin}/signin?code=${invite.code}`;
    navigator.clipboard.writeText(inviteLink);
    setCopiedCode(invite.code);
    
    // Reset copied status after 3 seconds
    setTimeout(() => {
      setCopiedCode(null);
    }, 3000);
  };

  // Format date for display
  const formatDate = (dateString: string | null) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Check if an invite is expired
  const isExpired = (expiresAt: string) => {
    return new Date(expiresAt) < new Date();
  };

  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Invite Management</h1>
      
      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-800 rounded-lg p-4 flex items-center">
          <AlertTriangle className="h-5 w-5 text-red-600 mr-3 flex-shrink-0" />
          <p className="text-sm">{error}</p>
          <button 
            className="ml-auto text-red-600 hover:text-red-800"
            onClick={() => setError(null)}
          >
            <XCircle className="h-5 w-5" />
          </button>
        </div>
      )}
      
      {success && (
        <div className="mb-4 bg-green-50 border border-green-200 text-green-800 rounded-lg p-4 flex items-center">
          <CheckCircle className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
          <p className="text-sm">{success}</p>
          <button 
            className="ml-auto text-green-600 hover:text-green-800"
            onClick={() => setSuccess(null)}
          >
            <XCircle className="h-5 w-5" />
          </button>
        </div>
      )}
      
      {/* Create new invite form */}
      <div className="bg-white shadow-sm rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Create New Invitation</h2>
        
        <form onSubmit={createInvite} className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              value={newInviteEmail}
              onChange={(e) => setNewInviteEmail(e.target.value)}
              className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
              placeholder="user@example.com"
              required
            />
          </div>
          
          <div className="flex items-end">
            <button
              type="submit"
              disabled={loading}
              className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                loading ? 'opacity-70 cursor-not-allowed' : ''
              }`}
            >
              <UserPlus className="h-4 w-4 mr-2" />
              {loading ? 'Creating...' : 'Create Invite'}
            </button>
          </div>
        </form>
      </div>
      
      {/* Invites list */}
      <div className="bg-white shadow-sm rounded-lg overflow-hidden">
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-900">Invitations</h2>
          <button
            onClick={fetchInvites}
            className="inline-flex items-center px-3 py-1.5 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <RefreshCw className="h-4 w-4 mr-1" />
            Refresh
          </button>
        </div>
        
        <div className="overflow-x-auto">
          {loading && invites.length === 0 ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
              <p className="mt-2 text-gray-500">Loading invitations...</p>
            </div>
          ) : invites.length === 0 ? (
            <div className="text-center py-8">
              <UserPlus className="h-12 w-12 text-gray-300 mx-auto" />
              <p className="mt-2 text-gray-500">No invitations created yet</p>
            </div>
          ) : (
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Email
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Invite Code
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Created
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Expires
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Status
                  </th>
                  <th
                    scope="col"
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {invites.map((invite) => (
                  <tr key={invite.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <Mail className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-900">{invite.email}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <span className="text-sm font-mono bg-gray-100 px-2 py-1 rounded">{invite.code}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(invite.created_at)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span className={isExpired(invite.expires_at) ? 'text-red-600' : ''}>
                        {formatDate(invite.expires_at)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {invite.is_used ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Used {invite.used_at ? formatDate(invite.used_at) : ''}
                        </span>
                      ) : isExpired(invite.expires_at) ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          <XCircle className="h-3 w-3 mr-1" />
                          Expired
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          Active
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <button
                        onClick={() => copyInviteLink(invite)}
                        disabled={invite.is_used || isExpired(invite.expires_at)}
                        className={`inline-flex items-center px-2 py-1 border border-gray-300 text-xs font-medium rounded shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                          invite.is_used || isExpired(invite.expires_at)
                            ? 'opacity-50 cursor-not-allowed'
                            : ''
                        }`}
                      >
                        {copiedCode === invite.code ? (
                          <>
                            <CheckCircle className="h-3 w-3 mr-1 text-green-500" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3 mr-1" />
                            Copy Link
                          </>
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}