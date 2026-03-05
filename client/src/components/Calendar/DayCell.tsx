import React, { useState } from 'react';
import { Task, Holiday } from '../../types';
import { TaskItem } from './TaskItem';
import {
  DayCellContainer,
  DayNumber,
  AddTaskButton,
  TasksList,
  HolidayBadge
} from './DayCell.styles';
import { TaskInput } from './TaskItem.styles';

interface DayCellProps {
  dayNumber: number;
  isToday: boolean;
  isCurrentMonth: boolean;
  tasks: Task[];
  holidays: Holiday[];
  isDraggingOver: boolean;
  draggedTaskId: string | null;
  onCreateTask: (text: string) => void;
  onUpdateTask: (id: string, text: string) => void;
  onDeleteTask: (id: string) => void;
  onDragStart: (task: Task, index: number) => void;
  onDragEnd: () => void;
  onDragEnter: (index: number) => void;
  onDragLeave: () => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (index: number) => void;
  draggingOverIndex: number | null;
}

export const DayCell: React.FC<DayCellProps> = ({
  dayNumber,
  isToday,
  isCurrentMonth,
  tasks,
  holidays,
  isDraggingOver,
  draggedTaskId,
  onCreateTask,
  onUpdateTask,
  onDeleteTask,
  onDragStart,
  onDragEnd,
  onDragEnter,
  onDragLeave,
  onDragOver,
  onDrop,
  draggingOverIndex
}) => {
  const [isCreating, setIsCreating] = useState(false);
  const [newTaskText, setNewTaskText] = useState('');

  const handleCreateClick = () => {
    setIsCreating(true);
  };

  const handleCreateKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newTaskText.trim()) {
      onCreateTask(newTaskText.trim());
      setNewTaskText('');
      setIsCreating(false);
    } else if (e.key === 'Escape') {
      setNewTaskText('');
      setIsCreating(false);
    }
  };

  const handleCreateBlur = () => {
    if (newTaskText.trim()) {
      onCreateTask(newTaskText.trim());
    }
    setNewTaskText('');
    setIsCreating(false);
  };

  return (
    <DayCellContainer
      isToday={isToday}
      isCurrentMonth={isCurrentMonth}
      isDraggingOver={isDraggingOver}
      onDragEnter={() => onDragEnter(-1)}
      onDragLeave={onDragLeave}
      onDragOver={onDragOver}
      onDrop={() => onDrop(tasks.length)}
    >
      <DayNumber isToday={isToday}>
        <span>{dayNumber}</span>
        <AddTaskButton className="add-task-button" onClick={handleCreateClick}>+</AddTaskButton>
      </DayNumber>

      {holidays.map((holiday, idx) => (
        <HolidayBadge key={idx} title={holiday.name}>
          {holiday.localName}
        </HolidayBadge>
      ))}

      <TasksList>
        {tasks.map((task, index) => (
          <div
            key={task._id}
            onDragEnter={() => onDragEnter(index)}
            onDragOver={onDragOver}
            onDrop={() => onDrop(index)}
          >
            <TaskItem
              task={task}
              isDragging={draggedTaskId === task._id}
              isDraggedOver={draggingOverIndex === index}
              onUpdate={onUpdateTask}
              onDelete={onDeleteTask}
              onDragStart={() => onDragStart(task, index)}
              onDragEnd={onDragEnd}
            />
          </div>
        ))}

        {isCreating && (
          <TaskInput
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            onKeyDown={handleCreateKeyDown}
            onBlur={handleCreateBlur}
            placeholder="Enter task..."
            autoFocus
          />
        )}
      </TasksList>
    </DayCellContainer>
  );
};
