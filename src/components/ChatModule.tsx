import React from 'react';
import { Upload, Lock, FileText } from 'lucide-react';

export function ChatModule() {
  return (
    <div className="bg-gradient-to-b from-white to-blue-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">theCenter Files</h2>
          <p className="mt-4 text-lg text-gray-600">
            Access and share resources in a private, secure environment
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-900">File Sharing</h3>
            </div>
            <Lock className="h-4 w-4 text-gray-400" />
          </div>

          <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center mb-6">
            <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-600 mb-2">Upload files securely</p>
            <p className="text-xs text-gray-500">Supports PDF, images, and notes</p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-xs text-blue-600 font-medium">PDF</span>
                </div>
                <span className="text-sm text-gray-600">DBT Skills Workbook</span>
              </div>
              <button className="text-blue-600 hover:text-blue-700">
                <Upload className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                  <span className="text-xs text-green-600 font-medium">IMG</span>
                </div>
                <span className="text-sm text-gray-600">Mindfulness Exercise Chart</span>
              </div>
              <button className="text-blue-600 hover:text-blue-700">
                <Upload className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <span className="text-xs text-purple-600 font-medium">DOC</span>
                </div>
                <span className="text-sm text-gray-600">Therapy Session Notes</span>
              </div>
              <button className="text-blue-600 hover:text-blue-700">
                <Upload className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <span className="text-xs text-yellow-600 font-medium">PDF</span>
                </div>
                <span className="text-sm text-gray-600">Breathing Exercises Guide</span>
              </div>
              <button className="text-blue-600 hover:text-blue-700">
                <Upload className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-6">
            <button className="w-full bg-blue-600 text-white rounded-lg py-2 px-4 hover:bg-blue-700 transition-colors flex items-center justify-center">
              <Upload className="h-5 w-5 mr-2" />
              <span>Upload New File</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}