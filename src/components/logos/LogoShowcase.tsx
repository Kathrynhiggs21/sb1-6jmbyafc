import React from 'react';
import { AnxietyCenterLogo, LogoSpacingGuide, BrandColors } from './LogoSystem';
import { Download, Image, Clipboard, Code } from 'lucide-react';

/**
 * Component to demonstrate all logo variants and provide usage guidelines
 */
export function LogoShowcase() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900">Anxiety Center Brand Assets</h1>
        <p className="mt-4 text-lg text-gray-600">
          Official logo system and brand guidelines for the Anxiety Center
        </p>
      </div>

      {/* Primary Logo Section */}
      <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Primary Logo</h2>
        <p className="text-gray-600 mb-8">
          The primary full-color logo should be used in most applications where possible.
          It represents the brand's professional and supportive approach to mental health care.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Full logo color */}
          <div className="flex flex-col items-center">
            <div className="bg-white p-6 rounded-lg border border-gray-200 flex items-center justify-center h-40">
              <AnxietyCenterLogo size="large" variant="color" type="full" />
            </div>
            <p className="text-sm font-medium text-gray-900 mt-2">Primary Logo</p>
            <p className="text-xs text-gray-500">Full color version</p>
          </div>
          
          {/* Icon only */}
          <div className="flex flex-col items-center">
            <div className="bg-white p-6 rounded-lg border border-gray-200 flex items-center justify-center h-40">
              <AnxietyCenterLogo size="large" variant="color" type="icon" />
            </div>
            <p className="text-sm font-medium text-gray-900 mt-2">Icon Logo</p>
            <p className="text-xs text-gray-500">For app icons and small spaces</p>
          </div>

          {/* Horizontal layout */}
          <div className="flex flex-col items-center">
            <div className="bg-white p-6 rounded-lg border border-gray-200 flex items-center justify-center h-40">
              <AnxietyCenterLogo size="large" variant="color" type="full" />
            </div>
            <p className="text-sm font-medium text-gray-900 mt-2">Horizontal Logo</p>
            <p className="text-xs text-gray-500">For website headers and materials</p>
          </div>
        </div>
      </div>

      {/* Secondary Logo Versions */}
      <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Monochrome Versions</h2>
        <p className="text-gray-600 mb-8">
          For use on colored backgrounds or when color printing isn't available.
          These versions maintain brand recognition while providing versatility.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="flex flex-col items-center">
            <div className="bg-white p-6 rounded-lg border border-gray-200 flex items-center justify-center h-32">
              <AnxietyCenterLogo size="medium" variant="black" type="full" />
            </div>
            <p className="text-sm font-medium mt-2">Black on Light</p>
          </div>
          
          <div className="flex flex-col items-center">
            <div className="bg-white p-6 rounded-lg border border-gray-200 flex items-center justify-center h-32">
              <AnxietyCenterLogo size="medium" variant="black" type="icon" />
            </div>
            <p className="text-sm font-medium mt-2">Icon - Black</p>
          </div>
          
          <div className="flex flex-col items-center">
            <div className="bg-gray-900 p-6 rounded-lg border border-gray-800 flex items-center justify-center h-32">
              <AnxietyCenterLogo size="medium" variant="white" type="full" />
            </div>
            <p className="text-sm font-medium mt-2">White on Dark</p>
          </div>
          
          <div className="flex flex-col items-center">
            <div className="bg-gray-900 p-6 rounded-lg border border-gray-800 flex items-center justify-center h-32">
              <AnxietyCenterLogo size="medium" variant="white" type="icon" />
            </div>
            <p className="text-sm font-medium mt-2">Icon - White</p>
          </div>
        </div>
      </div>

      {/* Logo Sizes */}
      <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Logo Sizes</h2>
        <p className="text-gray-600 mb-8">
          The logo is available in different standard sizes for various applications.
          Never scale the logo smaller than the minimum size to ensure legibility.
        </p>

        <div className="flex flex-wrap items-end justify-around py-8">
          <div className="flex flex-col items-center mx-4">
            <AnxietyCenterLogo size="small" />
            <p className="text-sm font-medium mt-2">Small (32px)</p>
            <p className="text-xs text-gray-500">Favicon, app icon</p>
          </div>
          
          <div className="flex flex-col items-center mx-4">
            <AnxietyCenterLogo size="medium" />
            <p className="text-sm font-medium mt-2">Medium (64px)</p>
            <p className="text-xs text-gray-500">Social media, buttons</p>
          </div>
          
          <div className="flex flex-col items-center mx-4">
            <AnxietyCenterLogo size="large" />
            <p className="text-sm font-medium mt-2">Large (120px)</p>
            <p className="text-xs text-gray-500">Website, digital media</p>
          </div>
          
          <div className="flex flex-col items-center mx-4">
            <AnxietyCenterLogo size="full" />
            <p className="text-sm font-medium mt-2">Full (240px)</p>
            <p className="text-xs text-gray-500">Print materials, signage</p>
          </div>
        </div>
      </div>

      {/* Logo Spacing */}
      <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Proper Spacing</h2>
        <p className="text-gray-600 mb-8">
          Always maintain minimum clear space around the logo to ensure visibility and impact.
          The clear space should be at least equal to the height of the "A" in "ANXIETY".
        </p>

        <div className="flex justify-center mb-8">
          <LogoSpacingGuide />
        </div>
      </div>

      {/* Brand Colors */}
      <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Brand Colors</h2>
        <p className="text-gray-600 mb-8">
          The Anxiety Center's color palette is designed to convey professionalism, calm, and hope.
          These colors should be used consistently across all materials.
        </p>

        <BrandColors />
      </div>

      {/* Logo Usage Guidelines */}
      <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Usage Guidelines</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-3">Do's</h3>
            <ul className="space-y-2">
              <li className="flex items-start">
                <span className="h-5 w-5 text-green-500 mr-2">✓</span>
                <span>Use the logo in its original proportions</span>
              </li>
              <li className="flex items-start">
                <span className="h-5 w-5 text-green-500 mr-2">✓</span>
                <span>Maintain clear space around the logo</span>
              </li>
              <li className="flex items-start">
                <span className="h-5 w-5 text-green-500 mr-2">✓</span>
                <span>Use approved color variations</span>
              </li>
              <li className="flex items-start">
                <span className="h-5 w-5 text-green-500 mr-2">✓</span>
                <span>Scale the logo proportionally</span>
              </li>
              <li className="flex items-start">
                <span className="h-5 w-5 text-green-500 mr-2">✓</span>
                <span>Use the white version on dark backgrounds</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-3">Don'ts</h3>
            <ul className="space-y-2">
              <li className="flex items-start">
                <span className="h-5 w-5 text-red-500 mr-2">✗</span>
                <span>Distort or stretch the logo</span>
              </li>
              <li className="flex items-start">
                <span className="h-5 w-5 text-red-500 mr-2">✗</span>
                <span>Change the logo colors outside of approved variants</span>
              </li>
              <li className="flex items-start">
                <span className="h-5 w-5 text-red-500 mr-2">✗</span>
                <span>Place the logo on busy backgrounds that reduce visibility</span>
              </li>
              <li className="flex items-start">
                <span className="h-5 w-5 text-red-500 mr-2">✗</span>
                <span>Add effects like shadows or glows to the logo</span>
              </li>
              <li className="flex items-start">
                <span className="h-5 w-5 text-red-500 mr-2">✗</span>
                <span>Recreate or modify the logo elements</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Download Section */}
      <div className="bg-white rounded-lg shadow-sm p-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Download Logo Files</h2>
        <p className="text-gray-600 mb-8">
          Download the official logo files in various formats for different use cases.
          Always use the appropriate file format for your specific needs.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center">
              <Image className="h-8 w-8 text-gray-400 mr-3" />
              <div>
                <p className="font-medium">PNG Format</p>
                <p className="text-sm text-gray-500">For digital use with transparency</p>
              </div>
            </div>
            <button className="px-3 py-2 bg-blue-600 text-white rounded-md flex items-center hover:bg-blue-700">
              <Download className="h-4 w-4 mr-1" />
              <span>Download</span>
            </button>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center">
              <Image className="h-8 w-8 text-gray-400 mr-3" />
              <div>
                <p className="font-medium">JPG Format</p>
                <p className="text-sm text-gray-500">For general purpose use</p>
              </div>
            </div>
            <button className="px-3 py-2 bg-blue-600 text-white rounded-md flex items-center hover:bg-blue-700">
              <Download className="h-4 w-4 mr-1" />
              <span>Download</span>
            </button>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center">
              <Code className="h-8 w-8 text-gray-400 mr-3" />
              <div>
                <p className="font-medium">SVG Format</p>
                <p className="text-sm text-gray-500">Scalable vector for web use</p>
              </div>
            </div>
            <button className="px-3 py-2 bg-blue-600 text-white rounded-md flex items-center hover:bg-blue-700">
              <Download className="h-4 w-4 mr-1" />
              <span>Download</span>
            </button>
          </div>
          
          <div className="border border-gray-200 rounded-lg p-4 flex items-center justify-between">
            <div className="flex items-center">
              <Clipboard className="h-8 w-8 text-gray-400 mr-3" />
              <div>
                <p className="font-medium">Vector Formats</p>
                <p className="text-sm text-gray-500">AI, EPS, PDF for print</p>
              </div>
            </div>
            <button className="px-3 py-2 bg-blue-600 text-white rounded-md flex items-center hover:bg-blue-700">
              <Download className="h-4 w-4 mr-1" />
              <span>Download</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}