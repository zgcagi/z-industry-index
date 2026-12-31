/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './or/index.html',
    './leaderboard/index.html',
    './tasks/index.html',
    './participate/index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        zii: {
          canvas: '#F7FAFF',
          panel: '#EEF5FF',
          tint: '#E4EFFF',
          border: '#DCE8FA',
          // Lighter, airier sky-azure primary brand blue
          cobalt: '#367AF6',
          cobaltDark: '#2563EB',
          sky: '#639BFF',
          navy: '#1E3A5F',
          ink: '#182230',
          slate: '#5F6B7A',
          teal: '#0D9488',
          tealLight: '#E6F7F5',
        },
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Text"',
          '"Segoe UI"',
          '"PingFang SC"',
          '"HarmonyOS Sans SC"',
          '"Hiragino Sans GB"',
          '"Microsoft YaHei"',
          'sans-serif',
        ],
        display: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"SF Pro Display"',
          '"Segoe UI"',
          '"PingFang SC"',
          '"HarmonyOS Sans SC"',
          '"Microsoft YaHei"',
          'sans-serif',
        ],
        mono: [
          '"SF Mono"',
          'ui-monospace',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
        ],
      },
      boxShadow: {
        soft: '0 2px 16px -4px rgba(54, 122, 246, 0.08), 0 1px 3px rgba(24, 34, 48, 0.03)',
        card: '0 6px 28px -8px rgba(54, 122, 246, 0.11), 0 1px 4px rgba(24, 34, 48, 0.04)',
        elevated: '0 18px 48px -12px rgba(54, 122, 246, 0.18), 0 4px 14px rgba(24, 34, 48, 0.05)',
      },
    },
  },
  plugins: [],
};
