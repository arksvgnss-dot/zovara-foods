import React from 'react';
import { Button } from 'antd';
import { SunOutlined, MoonOutlined } from '@ant-design/icons';

interface ThemeToggleProps {
  theme: 'light' | 'dark';
  onThemeChange: (theme: 'light' | 'dark') => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, onThemeChange }) => {
  const toggleTheme = () => {
    onThemeChange(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <Button
      type="text"
      className="glass-btn flex-center"
      onClick={toggleTheme}
      icon={theme === 'dark' ? (
        <SunOutlined style={{ fontSize: '18px', color: '#f08956' }} />
      ) : (
        <MoonOutlined style={{ fontSize: '18px', color: '#501d3d' }} />
      )}
      style={{
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: theme === 'dark' ? 'rgba(253, 247, 236, 0.08)' : 'rgba(80, 29, 61, 0.06)',
      }}
      aria-label="Toggle Light/Dark Theme"
    />
  );
};
export default ThemeToggle;
