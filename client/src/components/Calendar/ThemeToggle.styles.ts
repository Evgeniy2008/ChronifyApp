import styled from '@emotion/styled';

export const ThemeToggleContainer = styled.label`
  position: relative;
  display: inline-block;
  width: 58px;
  height: 32px;
  cursor: pointer;
`;

export const ToggleInput = styled.input`
  opacity: 0;
  width: 0;
  height: 0;

  &:checked + span {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  }

  &:checked + span:before {
    transform: translateX(26px);
  }

  &:focus + span {
    box-shadow: 0 0 0 3px var(--accent-soft);
  }
`;

export const ToggleSlider = styled.span<{ isDark: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #ffd89b 0%, #19547b 100%);
  border-radius: 999px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);

  &:before {
    content: '';
    position: absolute;
    height: 24px;
    width: 24px;
    left: 4px;
    bottom: 4px;
    background: white;
    border-radius: 50%;
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  }

  &:after {
    content: '${props => props.isDark ? '🌙' : '☀️'}';
    position: absolute;
    font-size: 14px;
    top: 50%;
    ${props => props.isDark ? 'right: 8px' : 'left: 8px'};
    transform: translateY(-50%);
    transition: opacity 0.2s;
  }
`;

export const CountrySelector = styled.div`
  position: relative;
`;

export const CountryButton = styled.button`
  height: 42px;
  padding: 0 14px;
  background: var(--surface-alt);
  color: var(--text-primary);
  border: 1px solid var(--border);
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.2s;
  min-width: 120px;
  touch-action: manipulation;

  &:hover {
    border-color: var(--accent);
  }

  &:focus {
    outline: none;
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-soft);
  }

  &:active {
    transform: scale(0.97);
  }

  @media (max-width: 768px) {
    height: 38px;
    padding: 0 12px;
    font-size: 13px;
    min-width: 100px;
  }

  @media (max-width: 480px) {
    height: 36px;
    padding: 0 10px;
    font-size: 12px;
    min-width: 90px;
  }

  @media (max-width: 375px) {
    padding: 0 8px;
    min-width: 80px;
  }
`;

export const CountryFlag = styled.span`
  font-size: 18px;
`;

export const CountryCode = styled.span`
  flex: 1;
  text-align: left;
`;

export const ArrowIcon = styled.span<{ isOpen: boolean }>`
  font-size: 12px;
  transition: transform 0.2s;
  transform: ${props => props.isOpen ? 'rotate(180deg)' : 'rotate(0)'};
`;

export const CountryDropdown = styled.div<{ isOpen: boolean }>`
  position: absolute;
  top: calc(100% + 6px);
  right: 0;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px;
  box-shadow: var(--shadow-md);
  min-width: 200px;
  max-height: 320px;
  overflow-y: auto;
  z-index: 1000;
  opacity: ${props => props.isOpen ? 1 : 0};
  visibility: ${props => props.isOpen ? 'visible' : 'hidden'};
  transform: ${props => props.isOpen ? 'translateY(0)' : 'translateY(-8px)'};
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);

  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: var(--surface-alt);
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: var(--border);
    border-radius: 4px;

    &:hover {
      background: var(--text-secondary);
    }
  }

  @media (max-width: 768px) {
    min-width: 180px;
    max-height: 280px;
    left: 0;
    right: 0;
  }

  @media (max-width: 480px) {
    min-width: 160px;
    max-height: 240px;
  }

  @media (max-width: 375px) {
    min-width: 140px;
  }
`;

export const CountryOption = styled.button<{ isSelected: boolean }>`
  width: 100%;
  padding: 10px 14px;
  background: ${props => props.isSelected ? 'var(--accent-soft)' : 'transparent'};
  color: var(--text-primary);
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  text-align: left;
  transition: background 0.15s;
  touch-action: manipulation;

  &:hover {
    background: var(--surface-alt);
  }

  &:first-of-type {
    border-radius: 10px 10px 0 0;
  }


  @media (max-width: 480px) {
    padding: 10px 12px;
    font-size: 12px;
  }

  @media (max-width: 375px) {
    padding: 8px 10px;
    min-height: 40px;
  }
  &:last-of-type {
    border-radius: 0 0 10px 10px;
  }

  @media (max-width: 768px) {
    padding: 12px 14px;
    font-size: 13px;
    min-height: 44px;
  }
`;

export const CountryName = styled.span`
  flex: 1;
  font-weight: 500;
`;
