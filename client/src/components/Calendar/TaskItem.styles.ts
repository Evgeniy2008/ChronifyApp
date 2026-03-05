import styled from '@emotion/styled';
import { css } from '@emotion/react';

interface TaskItemContainerProps {
  isDragging: boolean;
  isDraggedOver: boolean;
}

export const TaskItemContainer = styled.div<TaskItemContainerProps>`
  background: var(--accent);
  color: white;
  padding: 8px 10px;
  border-radius: 6px;
  font-size: 13px;
  cursor: grab;
  transition: all 0.2s;
  position: relative;
  user-select: none;
  min-width: 0;
  overflow: hidden;

  &:hover {
    filter: brightness(1.06);
    transform: translateY(-1px);
    box-shadow: var(--shadow-sm);
  }

  &:active {
    cursor: grabbing;
  }

  ${props => props.isDragging && css`
    opacity: 0.5;
    cursor: grabbing;
  `}

  ${props => props.isDraggedOver && css`
    border-top: 2px solid #ff6b6b;
    padding-top: 8px;
  `}

  @media (max-width: 768px) {
    padding: 10px 12px;
    font-size: 12px;
    min-height: 44px;
    touch-action: manipulation;

    &:hover {
      transform: none;
    }
  }

  @media (max-width: 480px) {
    padding: 8px 10px;
    font-size: 11px;
  }

  @media (max-width: 375px) {
    padding: 7px 8px;
    font-size: 11px;
    min-height: 40px;
  }
`;

export const TaskInput = styled.input`
  width: 100%;
  max-width: 100%;
  background: var(--surface-alt);
  color: var(--text-primary);
  border: 1px solid var(--accent);
  border-radius: 6px;
  padding: 8px 10px;
  font-size: 13px;
  outline: none;
  box-shadow: 0 0 0 3px var(--accent-soft);
  box-sizing: border-box;

  &:focus {
    border-color: var(--accent);
  }

  @media (max-width: 768px) {
    padding: 10px 12px;
    font-size: 14px;
    min-height: 44px;
  }

  @media (max-width: 480px) {
    font-size: 13px;
  }

  @media (max-width: 375px) {
    padding: 8px 10px;
    font-size: 13px;
    min-height: 40px;
  }
`;

export const TaskContent = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-width: 0;
  overflow: hidden;
`;

export const TaskText = styled.span`
  flex: 1;
  word-break: break-word;
  overflow-wrap: break-word;
  min-width: 0;
  line-height: 1.4;

  @media (max-width: 480px) {
    hyphens: auto;
  }
`;

export const DeleteButton = styled.button`
  background: transparent;
  border: none;
  color: white;
  cursor: pointer;
  font-size: 16px;
  padding: 0;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: all 0.2s;
  touch-action: manipulation;

  &:hover {
    background: rgba(255, 255, 255, 0.15);
  }

  &:active {
    transform: scale(0.9);
  }

  @media (max-width: 768px) {
    width: 32px;
    height: 32px;
    font-size: 18px;
  }

  @media (max-width: 375px) {
    width: 30px;
    height: 30px;
    font-size: 16px;
  }
`;
