import styled from '@emotion/styled';
import { css } from '@emotion/react';

interface DayCellContainerProps {
  isToday: boolean;
  isCurrentMonth: boolean;
  isDraggingOver: boolean;
}

export const DayCellContainer = styled.div<DayCellContainerProps>`
  background: ${props => props.isToday ? 'var(--surface-alt)' : 'var(--bg-secondary)'};
  border: 1px solid ${props => props.isDraggingOver || props.isToday ? 'var(--accent)' : 'var(--border)'};
  border-radius: 12px;
  min-height: 150px;
  min-width: 0;
  padding: 10px;
  display: flex;
  flex-direction: column;
  opacity: ${props => props.isCurrentMonth ? 1 : 0.45};
  transition: all 0.2s;
  overflow: hidden;

  box-shadow: ${props => props.isToday ? '0 0 0 3px var(--accent-soft)' : 'none'};

  &:hover {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-soft);
  }

  &:hover .add-task-button {
    opacity: 1;
  }

  ${props => props.isDraggingOver && css`
    background: var(--surface-alt);
    box-shadow: 0 0 0 3px var(--accent-soft);
  `}

  @media (max-width: 768px) {
    min-height: 100px;
    padding: 6px;
    border-radius: 8px;

    &:hover {
      box-shadow: ${props => props.isToday ? '0 0 0 3px var(--accent-soft)' : 'none'};
    }
  }

  @media (max-width: 480px) {
    min-height: 100px;
    padding: 6px;
    border-radius: 6px;
  }

  @media (max-width: 375px) {
    min-height: 110px;
    padding: 5px;
    border-radius: 4px;
  }
`;

export const DayNumber = styled.div<{ isToday: boolean }>`
  font-size: 13px;
  font-weight: ${props => props.isToday ? 700 : 600};
  color: ${props => props.isToday ? 'var(--accent)' : 'var(--text-primary)'};
  margin-bottom: 6px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    font-size: 11px;
    margin-bottom: 4px;
  }

  @media (max-width: 480px) {
    font-size: 10px;
    margin-bottom: 2px;
  }

  @media (max-width: 375px) {
    font-size: 9px;
    margin-bottom: 2px;
  }
`;

export const AddTaskButton = styled.button`
  background: transparent;
  border: none;
  color: var(--accent);
  cursor: pointer;
  font-size: 18px;
  font-weight: 700;
  padding: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: all 0.2s;
  opacity: 0;
  touch-action: manipulation;

  &:hover {
    background: var(--accent-soft);
  }

  @media (max-width: 768px) {

  @media (max-width: 480px) {
    width: 18px;
    height: 18px;
    font-size: 14px;
  @media (max-width: 768px) {
    opacity: 1;
    width: 20px;
    height: 20px;
    font-size: 16px;
  }

  @media (max-width: 480px) {
    width: 18px;
    height: 18px;
    font-size: 14px;
  }

  @media (max-width: 375px) {
    width: 16px;
    height: 16px;
    font-size: 13px;
  }
`;

export const TasksList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  min-width: 0;
  overflow: hidden;
`;

export const HolidayBadge = styled.div`
  background: var(--warning-soft);
  color: var(--text-primary);
  font-size: 11px;
  font-weight: 600;
  padding: 4px 8px;
  border-radius: 4px;
  margin-bottom: 4px;
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
  border: 1px solid var(--border);

  @media (max-width: 768px) {
    font-size: 9px;
    padding: 3px 6px;
    margin-bottom: 3px;
  }

  @media (max-width: 480px) {
    font-size: 8px;
    padding: 2px 4px;
  }

  @media (max-width: 375px) {
    font-size: 7px;
    padding: 2px 3px;
  }
`;
