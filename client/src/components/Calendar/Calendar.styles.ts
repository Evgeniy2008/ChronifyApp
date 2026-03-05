import styled from '@emotion/styled';

export const CalendarContainer = styled.div`
  max-width: 1440px;
  margin: 0 auto;
  padding: 24px;
  background: var(--bg-primary);
  min-height: 100vh;
  overflow-x: hidden;

  @media (max-width: 768px) {
    padding: 12px;
  }

  @media (max-width: 480px) {
    padding: 8px;
  }

  @media (max-width: 375px) {
    padding: 6px;
  }
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 20px;
  background: var(--surface);
  border: 1px solid var(--border);
  padding: 18px 20px;
  border-radius: 16px;
  box-shadow: var(--shadow-sm);

  @media (max-width: 1200px) {
    flex-direction: column;
  }

  @media (max-width: 768px) {
    padding: 14px;
    gap: 14px;
    margin-bottom: 14px;
    border-radius: 12px;
  }

  @media (max-width: 480px) {
    padding: 10px;
    gap: 10px;
    margin-bottom: 10px;
  }

  @media (max-width: 375px) {
    padding: 8px;
    gap: 8px;
  }
`;

export const TitleBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Title = styled.h1`
  font-size: 30px;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0;

  @media (max-width: 768px) {
    font-size: 24px;
  }

  @media (max-width: 480px) {
    font-size: 20px;
  }

  @media (max-width: 375px) {
    font-size: 18px;
  }
`;

export const UserBadge = styled.div`
  width: fit-content;
  background: var(--surface-alt);
  border: 1px solid var(--border);
  color: var(--text-secondary);
  border-radius: 999px;
  padding: 6px 10px;
  font-size: 12px;
  font-weight: 600;
`;

export const Controls = styled.div`
  display: flex;
  flex: 1;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;

  @media (max-width: 1200px) {
    width: 100%;
    justify-content: flex-start;
  }

  @media (max-width: 768px) {
    gap: 8px;
  }
`;

export const SearchInput = styled.input`
  height: 42px;
  min-width: 280px;
  padding: 0 14px;
  font-size: 14px;
  border: 1px solid var(--border);
  border-radius: 10px;
  width: 340px;
  background: var(--surface-alt);
  color: var(--text-primary);
  transition: all 0.2s;

  &::placeholder {
    color: var(--text-secondary);
  }

  &:focus {
    outline: none;
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-soft);
  }

  @media (max-width: 1200px) {
    width: 100%;
    min-width: unset;
    order: -1;
  }

  @media (max-width: 768px) {
    height: 38px;
    font-size: 13px;
  }

  @media (max-width: 480px) {
    height: 36px;
    font-size: 12px;
    padding: 0 10px;
  }
`;

export const MonthNav = styled.div`
  display: grid;
  grid-template-columns: 42px 220px 42px;
  align-items: center;
  gap: 8px;

  @media (max-width: 768px) {
    grid-template-columns: 38px minmax(140px, 1fr) 38px;
    gap: 6px;
  }

  @media (max-width: 480px) {
    grid-template-columns: 34px minmax(120px, 1fr) 34px;
    gap: 4px;
  }

  @media (max-width: 375px) {
    grid-template-columns: 32px 1fr 32px;
    gap: 4px;
  }
`;

export const MonthLabel = styled.div`
  text-align: center;
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  white-space: nowrap;

  @media (max-width: 768px) {
    font-size: 16px;
  }

  @media (max-width: 480px) {
    font-size: 14px;
  }

  @media (max-width: 375px) {
    font-size: 13px;
  }
`;

export const IconButton = styled.button`
  width: 42px;
  height: 42px;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--surface-alt);
  color: var(--text-primary);
  cursor: pointer;
  font-size: 14px;
  font-weight: 700;
  touch-action: manipulation;

  &:hover {
    border-color: var(--accent);
    color: var(--accent);
  }

  &:active {
    transform: scale(0.96);
  }

  @media (max-width: 768px) {
    width: 38px;
    height: 38px;
    font-size: 13px;
  }

  @media (max-width: 480px) {
    width: 34px;
    height: 34px;
    font-size: 12px;
  }

  @media (max-width: 375px) {
    width: 32px;
    height: 32px;
    font-size: 11px;
  }
`;

export const RightControls = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    gap: 8px;
    width: 100%;
  }

  @media (max-width: 480px) {
    gap: 6px;
  }
`;

export const ActionButton = styled.button`
  height: 42px;
  padding: 0 14px;
  background: var(--accent);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: filter 0.2s;
  touch-action: manipulation;
  white-space: nowrap;

  &:hover {
    filter: brightness(1.05);
  }

  &:active {
    transform: scale(0.97);
  }

  @media (max-width: 768px) {
    height: 38px;
    padding: 0 12px;
    font-size: 13px;
  }

  @media (max-width: 480px) {
    height: 36px;
    padding: 0 10px;
    font-size: 12px;
  }

  @media (max-width: 375px) {
    padding: 0 8px;
  }
`;
