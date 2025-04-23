import React from 'react';

// Define types for logo props
interface LogoProps {
  variant?: 'primary' | 'monochrome' | 'black' | 'white';
  layout?: 'horizontal' | 'vertical' | 'icon';
  size?: 'small' | 'medium' | 'large' | 'custom';
  width?: number;
  height?: number;
  className?: string;
  withClearSpace?: boolean;
  onClick?: () => void;
}

interface BrandColorProps {
  darkMode?: boolean;
}

// Define brand colors (these would be replaced with the actual brand colors)
const BRAND_COLORS = {
  primary: '#0B3C5D',
  secondary: '#328CC1',
  accent: '#D9B310',
  dark: '#1D2731',
  light: '#F5F5F5',
};

// Professional Logo Component
export const Logo: React.FC<LogoProps> = ({
  variant = 'primary',
  layout = 'horizontal',
  size = 'medium',
  width,
  height,
  className = '',
  withClearSpace = false,
  onClick,
}) => {
  // Size mapping for predefined sizes
  const getSizeValues = () => {
    switch (size) {
      case 'small':
        return layout === 'icon' ? { width: 32, height: 32 } : { width: 120, height: 40 };
      case 'medium':
        return layout === 'icon' ? { width: 48, height: 48 } : { width: 180, height: 60 };
      case 'large':
        return layout === 'icon' ? { width: 64, height: 64 } : { width: 240, height: 80 };
      default:
        return { width: width || 180, height: height || 60 };
    }
  };

  // Get colors based on variant
  const getColors = () => {
    switch (variant) {
      case 'monochrome':
        return {
          primary: BRAND_COLORS.primary,
          secondary: BRAND_COLORS.primary,
          accent: BRAND_COLORS.primary,
          text: BRAND_COLORS.primary,
        };
      case 'black':
        return {
          primary: '#000000',
          secondary: '#000000',
          accent: '#000000',
          text: '#000000',
        };
      case 'white':
        return {
          primary: '#FFFFFF',
          secondary: '#FFFFFF',
          accent: '#FFFFFF',
          text: '#FFFFFF',
        };
      default:
        return {
          primary: BRAND_COLORS.primary,
          secondary: BRAND_COLORS.secondary,
          accent: BRAND_COLORS.accent,
          text: BRAND_COLORS.dark,
        };
    }
  };

  const { width: finalWidth, height: finalHeight } = getSizeValues();
  const colors = getColors();
  
  // Add clear space padding if requested
  const clearSpacePadding = withClearSpace ? Math.round(finalHeight * 0.5) : 0;
  const containerStyle = withClearSpace ? { padding: clearSpacePadding } : {};

  // Create the logo based on layout
  const renderLogo = () => {
    // Icon-only logo - perfect for app icons, favicons, and profile pictures
    if (layout === 'icon') {
      return (
        <svg 
          width={finalWidth} 
          height={finalHeight} 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          onClick={onClick}
          style={containerStyle}
        >
          {/* Main shape - a shield/hexagon representing security and strength */}
          <path 
            d="M50 5L87.5 25V55C87.5 72.5 70 87.5 50 95C30 87.5 12.5 72.5 12.5 55V25L50 5Z" 
            fill={colors.primary} 
          />
          
          {/* Accent lines symbolizing growth and forward movement */}
          <path 
            d="M35 40L65 40M35 55L65 55M35 70L65 70" 
            stroke={colors.accent} 
            strokeWidth="8" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
          
          {/* Secondary element - represents innovation and precision */}
          <circle 
            cx="50" 
            cy="30" 
            r="10" 
            fill={colors.secondary} 
          />
        </svg>
      );
    }

    // Horizontal layout - best for headers and signatures
    if (layout === 'horizontal') {
      return (
        <svg 
          width={finalWidth} 
          height={finalHeight} 
          viewBox="0 0 300 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          onClick={onClick}
          style={containerStyle}
        >
          {/* Icon portion */}
          <g transform="translate(0, 0) scale(0.8)">
            <path 
              d="M50 5L87.5 25V55C87.5 72.5 70 87.5 50 95C30 87.5 12.5 72.5 12.5 55V25L50 5Z" 
              fill={colors.primary} 
            />
            <path 
              d="M35 40L65 40M35 55L65 55M35 70L65 70" 
              stroke={colors.accent} 
              strokeWidth="6" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
            />
            <circle 
              cx="50" 
              cy="30" 
              r="10" 
              fill={colors.secondary} 
            />
          </g>
          
          {/* Company name */}
          <text
            x="105"
            y="45"
            fontSize="30"
            fontWeight="700"
            fontFamily="Arial, sans-serif"
            fill={colors.text}
            letterSpacing="0.02em"
          >
            COMPANY
          </text>
          
          {/* Tagline */}
          <text
            x="105"
            y="70"
            fontSize="16"
            fontWeight="400"
            fontFamily="Arial, sans-serif"
            fill={colors.secondary}
            letterSpacing="0.05em"
          >
            PROFESSIONAL SERVICES
          </text>
        </svg>
      );
    }

    // Vertical layout - great for merchandise and centered applications
    return (
      <svg 
        width={finalWidth} 
        height={Math.round(finalHeight * 1.5)} 
        viewBox="0 0 200 300" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        onClick={onClick}
        style={containerStyle}
      >
        {/* Icon portion */}
        <g transform="translate(50, 20)">
          <path 
            d="M50 5L87.5 25V55C87.5 72.5 70 87.5 50 95C30 87.5 12.5 72.5 12.5 55V25L50 5Z" 
            fill={colors.primary} 
          />
          <path 
            d="M35 40L65 40M35 55L65 55M35 70L65 70" 
            stroke={colors.accent} 
            strokeWidth="6" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
          />
          <circle 
            cx="50" 
            cy="30" 
            r="10" 
            fill={colors.secondary} 
          />
        </g>
        
        {/* Company name */}
        <text
          x="100"
          y="160"
          fontSize="28"
          fontWeight="700"
          fontFamily="Arial, sans-serif"
          fill={colors.text}
          textAnchor="middle"
          letterSpacing="0.02em"
        >
          COMPANY
        </text>
        
        {/* Tagline */}
        <text
          x="100"
          y="190"
          fontSize="14"
          fontWeight="400"
          fontFamily="Arial, sans-serif"
          fill={colors.secondary}
          textAnchor="middle"
          letterSpacing="0.05em"
        >
          PROFESSIONAL SERVICES
        </text>
      </svg>
    );
  };

  return renderLogo();
};

// Component for showing the clear space requirements
export const LogoClearSpace: React.FC<{ variant?: 'primary' | 'monochrome' | 'black' | 'white' }> = ({ 
  variant = 'primary' 
}) => {
  return (
    <div className="relative inline-block p-6 border border-dashed border-gray-300 rounded">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="border-2 border-blue-300 border-dashed w-full h-full opacity-40"></div>
      </div>
      
      <Logo variant={variant} size="medium" />
      
      <div className="absolute inset-0 flex justify-between px-2">
        <div className="h-full border-l-2 border-blue-500 flex flex-col items-center justify-center">
          <span className="transform -rotate-90 text-xs text-blue-600 bg-white px-1">X-height</span>
        </div>
        <div className="h-full border-l-2 border-blue-500 flex flex-col items-center justify-center">
          <span className="transform -rotate-90 text-xs text-blue-600 bg-white px-1">X-height</span>
        </div>
      </div>
      
      <div className="absolute inset-0 flex flex-col justify-between py-2">
        <div className="w-full border-t-2 border-blue-500 flex items-center justify-center">
          <span className="text-xs text-blue-600 bg-white px-1">X-height</span>
        </div>
        <div className="w-full border-t-2 border-blue-500 flex items-center justify-center">
          <span className="text-xs text-blue-600 bg-white px-1">X-height</span>
        </div>
      </div>
    </div>
  );
};

// Component to display the brand color palette
export const BrandColors: React.FC<BrandColorProps> = ({ darkMode = false }) => {
  const colorItems = [
    { name: 'Primary', value: BRAND_COLORS.primary },
    { name: 'Secondary', value: BRAND_COLORS.secondary },
    { name: 'Accent', value: BRAND_COLORS.accent },
    { name: 'Dark', value: BRAND_COLORS.dark },
    { name: 'Light', value: BRAND_COLORS.light }
  ];

  return (
    <div className={`rounded-lg p-6 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
      <h3 className={`text-lg font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Brand Colors</h3>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {colorItems.map((item) => (
          <div key={item.name} className="flex flex-col items-center">
            <div 
              className="w-16 h-16 rounded-lg mb-2" 
              style={{ backgroundColor: item.value, boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
            ></div>
            <span className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{item.name}</span>
            <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Component to demonstrate logo size requirements
export const LogoSizes: React.FC = () => {
  return (
    <div className="p-6 bg-white rounded-lg">
      <h3 className="text-lg font-semibold mb-4 text-gray-900">Minimum Size Requirements</h3>
      
      <div className="flex flex-col space-y-8">
        <div>
          <h4 className="text-base font-medium text-gray-800 mb-3">Horizontal Layout</h4>
          <div className="flex items-end space-x-8">
            <div className="flex flex-col items-center">
              <Logo layout="horizontal" size="small" />
              <div className="mt-2">
                <p className="text-sm font-medium text-gray-700">Minimum Size</p>
                <p className="text-xs text-gray-500">120px × 40px</p>
              </div>
            </div>
          </div>
        </div>
        
        <div>
          <h4 className="text-base font-medium text-gray-800 mb-3">Vertical Layout</h4>
          <div className="flex items-end space-x-8">
            <div className="flex flex-col items-center">
              <Logo layout="vertical" size="small" />
              <div className="mt-2">
                <p className="text-sm font-medium text-gray-700">Minimum Size</p>
                <p className="text-xs text-gray-500">80px × 120px</p>
              </div>
            </div>
          </div>
        </div>
        
        <div>
          <h4 className="text-base font-medium text-gray-800 mb-3">Icon Only</h4>
          <div className="flex items-end space-x-8">
            <div className="flex flex-col items-center">
              <Logo layout="icon" size="small" />
              <div className="mt-2">
                <p className="text-sm font-medium text-gray-700">Minimum Size</p>
                <p className="text-xs text-gray-500">32px × 32px</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Logo;