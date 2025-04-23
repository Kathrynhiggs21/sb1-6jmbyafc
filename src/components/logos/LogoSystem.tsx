import React from 'react';

type LogoSize = 'small' | 'medium' | 'large' | 'full';
type LogoVariant = 'color' | 'black' | 'white';
type LogoType = 'full' | 'icon';

interface LogoProps {
  size?: LogoSize;
  variant?: LogoVariant;
  type?: LogoType;
  className?: string;
  onClick?: () => void;
}

// Official brand colors
const BRAND_COLORS = {
  primaryBlue: '#1E5F94', // Deep blue representing trust and professionalism
  primaryGreen: '#56B28F', // Calming teal/green representing healing
  secondaryBlue: '#8ABFE6', // Lighter blue for accents
  textDark: '#2E384D', // Dark blue-gray for text
  accentGold: '#F7C663', // Warm gold for highlights and accent
  gray: '#6D7A8C', // Neutral gray for supporting elements
};

// Size mapping in pixels
const SIZE_MAP = {
  small: { width: 32, height: 32 },
  medium: { width: 64, height: 64 },
  large: { width: 120, height: 120 },
  full: { width: 240, height: 240 },
};

/**
 * theCenter Logo Component
 * 
 * Renders the organization's logo in various sizes, colors, and formats
 * according to the official brand guidelines.
 */
export const AnxietyCenterLogo: React.FC<LogoProps> = ({
  size = 'medium',
  variant = 'color',
  type = 'full',
  className = '',
  onClick,
}) => {
  const dimensions = SIZE_MAP[size];
  
  // Set colors based on variant
  const getColors = () => {
    if (variant === 'black') {
      return {
        primary: '#000000',
        secondary: '#000000',
        accent: '#000000',
        text: '#000000',
      };
    } else if (variant === 'white') {
      return {
        primary: '#FFFFFF',
        secondary: '#FFFFFF',
        accent: '#FFFFFF',
        text: '#FFFFFF',
      };
    } else {
      return {
        primary: BRAND_COLORS.primaryBlue,
        secondary: BRAND_COLORS.primaryGreen,
        accent: BRAND_COLORS.accentGold,
        text: BRAND_COLORS.textDark,
      };
    }
  };
  
  const colors = getColors();
  
  // Icon-only logo
  if (type === 'icon') {
    return (
      <svg
        width={dimensions.width}
        height={dimensions.height}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        onClick={onClick}
      >
        {/* Circular background */}
        <circle cx="60" cy="60" r="58" fill={colors.primary} />
        
        {/* Geometric brain icon representing mental health and calm */}
        <path
          d="M60 30C48.954 30 40 38.954 40 50C40 56.365 43.087 61.967 47.858 65.236C46.692 67.348 46 69.752 46 72.307C46 80.083 52.268 86.351 60.044 86.351C67.82 86.351 74.088 80.083 74.088 72.307C74.088 69.752 73.396 67.348 72.23 65.236C77.001 61.967 80.088 56.365 80.088 50C80.088 38.954 71.134 30 60.088 30H60Z"
          fill={colors.secondary}
        />
        
        {/* Abstract wave representing anxiety and its management */}
        <path
          d="M36 46C36 46 46 38 60 46C74 54 84 46 84 46"
          stroke={colors.accent}
          strokeWidth="6"
          strokeLinecap="round"
        />
        
        {/* Second wave (offset) */}
        <path
          d="M36 58C36 58 46 50 60 58C74 66 84 58 84 58"
          stroke={colors.accent}
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  
  // Full logo with text
  return (
    <svg
      width={type === 'full' ? dimensions.width * 2.5 : dimensions.width}
      height={dimensions.height}
      viewBox="0 0 300 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      onClick={onClick}
    >
      {/* Icon portion */}
      <circle cx="60" cy="60" r="58" fill={colors.primary} />
      <path
        d="M60 30C48.954 30 40 38.954 40 50C40 56.365 43.087 61.967 47.858 65.236C46.692 67.348 46 69.752 46 72.307C46 80.083 52.268 86.351 60.044 86.351C67.82 86.351 74.088 80.083 74.088 72.307C74.088 69.752 73.396 67.348 72.23 65.236C77.001 61.967 80.088 56.365 80.088 50C80.088 38.954 71.134 30 60.088 30H60Z"
        fill={colors.secondary}
      />
      <path
        d="M36 46C36 46 46 38 60 46C74 54 84 46 84 46"
        stroke={colors.accent}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M36 58C36 58 46 50 60 58C74 66 84 58 84 58"
        stroke={colors.accent}
        strokeWidth="6"
        strokeLinecap="round"
      />
      
      {/* Text portion - "theCenter Support App" instead of "Anxiety Center" */}
      <text
        x="130"
        y="54"
        fontSize="28"
        fontWeight="700"
        fontFamily="Arial, sans-serif"
        fill={colors.text}
        letterSpacing="0.02em"
      >
        theCenter
      </text>
      
      {/* Tagline */}
      <text
        x="130"
        y="78"
        fontSize="14"
        fontWeight="400"
        fontFamily="Arial, sans-serif"
        fill={colors.primary}
        letterSpacing="0.03em"
      >
        SUPPORT APP
      </text>
    </svg>
  );
};

/**
 * Logo spacing guidelines component for documentation
 */
export const LogoSpacingGuide: React.FC = () => {
  return (
    <div className="border border-gray-300 p-4 rounded-lg">
      <h3 className="text-lg font-semibold mb-4">Logo Spacing Guidelines</h3>
      <div className="relative inline-block border border-dashed border-gray-400 p-8">
        {/* Spacing indicators */}
        <div className="absolute top-0 left-0 w-full h-8 border-t border-l border-r border-dashed border-gray-400"></div>
        <div className="absolute bottom-0 left-0 w-full h-8 border-b border-l border-r border-dashed border-gray-400"></div>
        <div className="absolute top-0 left-0 h-full w-8 border-l border-t border-b border-dashed border-gray-400"></div>
        <div className="absolute top-0 right-0 h-full w-8 border-r border-t border-b border-dashed border-gray-400"></div>
        
        {/* Logo */}
        <AnxietyCenterLogo size="medium" />
      </div>
      <p className="text-sm text-gray-600 mt-4">
        Maintain clear space around the logo at least equal to the height of the "t" in "theCenter"
      </p>
    </div>
  );
};

/**
 * Brand colors documentation
 */
export const BrandColors: React.FC = () => {
  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold mb-4">Brand Colors</h3>
      <div className="grid grid-cols-3 gap-4">
        {Object.entries(BRAND_COLORS).map(([name, color]) => (
          <div key={name} className="flex flex-col items-center">
            <div
              className="w-16 h-16 rounded-lg mb-2"
              style={{ backgroundColor: color }}
            ></div>
            <span className="text-sm font-medium">{name}</span>
            <span className="text-xs text-gray-500">{color}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnxietyCenterLogo;