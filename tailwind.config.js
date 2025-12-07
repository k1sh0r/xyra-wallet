/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Surface Colors (Dark Mode) - from Kana Colors JSON
        'surface-0': 'rgb(8, 10, 10)',      // VariableID:3089:168 Dark Mode
        'surface-1': 'rgb(18, 20, 20)',     // VariableID:3022:438 Dark Mode
        'surface-2': 'rgb(28, 31, 32)',     // VariableID:3022:439 Dark Mode
        'surface-3': 'rgb(38, 41, 43)',     // VariableID:3022:440 Dark Mode
        'surface-accent-1': 'rgb(0, 122, 122)',  // VariableID:3023:462
        'surface-accent-2': 'rgb(0, 150, 150)',  // VariableID:3023:463
        
        // Primary Color - from Kana Colors JSON
        'primary': 'rgb(0, 255, 240)',      // VariableID:3023:474 Primary/Primary
        
        // Text Colors (Dark Mode) - from Kana Colors JSON
        'text-1': 'rgb(255, 255, 255)',     // VariableID:3023:484 Dark Mode
        'text-2': 'rgba(255, 255, 255, 0.8)', // VariableID:3023:485 Dark Mode
        'text-3': 'rgba(255, 255, 255, 0.6)', // VariableID:3023:486 Dark Mode
        'text-accent-1': 'rgb(0, 204, 204)', // VariableID:3023:487 Dark Mode
        'text-accent-2': 'rgb(0, 255, 240)', // VariableID:3023:488 Dark Mode
        
        // Success Colors - from Kana Colors JSON
        'success-light': 'rgb(185, 246, 202)', // VariableID:3042:245 Dark Mode
        'success': 'rgb(102, 187, 106)',        // VariableID:3042:246
        'success-dark': 'rgb(27, 125, 32)',     // VariableID:3042:247 Dark Mode
        
        // Error Colors - from Kana Colors JSON
        'error-light': 'rgb(255, 205, 210)', // VariableID:3042:249 Dark Mode
        'error': 'rgb(239, 83, 80)',         // VariableID:3042:250
        'error-dark': 'rgb(183, 28, 28)',    // VariableID:3042:251 Dark Mode
        
        // Border Colors - from Kana Colors JSON
        'border-1': 'rgba(255, 255, 255, 0.1)', // VariableID:3042:230 Dark Mode
        'border-2': 'rgba(255, 255, 255, 0.2)', // VariableID:3042:231 Dark Mode
        'border-3': 'rgba(255, 255, 255, 0.3)', // VariableID:3103:762 Dark Mode
      },
    },
  },
  plugins: [],
}

