import React, { useState } from 'react';
import { Task } from '../../types';
import {
  TaskItemContainer,
  TaskInput,
  TaskContent,
  TaskText,
  DeleteButton
} from './TaskItem.styles';

interface TaskItemProps {
  task: Task;
  isDragging: boolean;
  isDraggedOver: boolean;
  onUpdate: (id: string, text: string) => void;
  onDelete: (id: string) => void;
  onDragStart: () => void;
  onDragEnd: () => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({
  task,
  isDragging,
  isDraggedOver,
  onUpdate,
  onDelete,
  onDragStart,
  onDragEnd
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleDoubleClick = () => {
    setIsEditing(true);
    setEditText(task.text);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      if (editText.trim()) {
        onUpdate(task._id, editText.trim());
      }
      setIsEditing(false);
    } else if (e.key === 'Escape') {
      setEditText(task.text);
      setIsEditing(false);
    }
  };

  const handleBlur = () => {
    if (editText.trim() && editText !== task.text) {
      onUpdate(task._id, editText.trim());
    } else {
      setEditText(task.text);
    }
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <TaskInput
        value={editText}
        onChange={(e) => setEditText(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
        autoFocus
      />
    );
  }

  return (
    <TaskItemContainer
      isDragging={isDragging}
      isDraggedOver={isDraggedOver}
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onDoubleClick={handleDoubleClick}
    >
      <TaskContent>
        <TaskText>{task.text}</TaskText>
        <DeleteButton onClick={() => onDelete(task._id)}>×</DeleteButton>
      </TaskContent>
    </TaskItemContainer>
  );
};
