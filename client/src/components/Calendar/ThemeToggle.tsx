import React from 'react';
import { ThemeToggleContainer, ToggleInput, ToggleSlider } from './ThemeToggle.styles';

interface ThemeToggleProps {
  theme: 'dark' | 'light';
  onToggle: () => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ theme, onToggle }) => {
  return (
    <ThemeToggleContainer>
      <ToggleInput
        type="checkbox"
        checked={theme === 'light'}
        onChange={onToggle}
        aria-label="Toggle theme"
      />
      <ToggleSlider isDark={theme === 'dark'} />
    </ThemeToggleContainer>
  );
};
