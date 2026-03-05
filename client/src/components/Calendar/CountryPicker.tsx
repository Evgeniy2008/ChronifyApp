import React, { useRef, useState, useEffect } from 'react';
import {
  CountrySelector,
  CountryButton,
  CountryFlag,
  CountryCode,
  ArrowIcon,
  CountryDropdown,
  CountryOption,
  CountryName
} from './ThemeToggle.styles';

interface Country {
  code: string;
  name: string;
  flag: string;
}

const COUNTRIES: Country[] = [
  { code: 'UA', name: 'Ukraine', flag: '🇺🇦' },
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'PL', name: 'Poland', flag: '🇵🇱' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' },
  { code: 'FR', name: 'France', flag: '🇫🇷' },
  { code: 'IT', name: 'Italy', flag: '🇮🇹' },
  { code: 'ES', name: 'Spain', flag: '🇪🇸' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵' }
];

interface CountryPickerProps {
  selectedCountry: string;
  onCountryChange: (code: string) => void;
}

export const CountryPicker: React.FC<CountryPickerProps> = ({ selectedCountry, onCountryChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selected = COUNTRIES.find(c => c.code === selectedCountry) || COUNTRIES[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (code: string) => {
    onCountryChange(code);
    setIsOpen(false);
  };

  return (
    <CountrySelector ref={dropdownRef}>
      <CountryButton onClick={() => setIsOpen(!isOpen)}>
        <CountryFlag>{selected.flag}</CountryFlag>
        <CountryCode>{selected.code}</CountryCode>
        <ArrowIcon isOpen={isOpen}>▼</ArrowIcon>
      </CountryButton>
      <CountryDropdown isOpen={isOpen}>
        {COUNTRIES.map(country => (
          <CountryOption
            key={country.code}
            isSelected={country.code === selectedCountry}
            onClick={() => handleSelect(country.code)}
          >
            <CountryFlag>{country.flag}</CountryFlag>
            <CountryName>{country.name}</CountryName>
            <CountryCode>{country.code}</CountryCode>
          </CountryOption>
        ))}
      </CountryDropdown>
    </CountrySelector>
  );
};
