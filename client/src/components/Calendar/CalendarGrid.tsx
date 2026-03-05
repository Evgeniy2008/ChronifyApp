import React from 'react';
import { Task, Holiday } from '../../types';
import { DayCell } from './DayCell';
import { GridContainer, WeekDaysRow, WeekDay, DaysGrid } from './CalendarGrid.styles';
import { getWeekDays, formatDate, isToday, isSameMonth } from '../../utils/dateUtils';

interface CalendarGridProps {
  days: Date[];
  currentMonth: number;
  currentYear: number;
  tasks: Task[];
  holidays: Holiday[];
  searchQuery: string;
  dragState: any;
  onCreateTask: (date: string, text: string) => void;
  onUpdateTask: (id: string, text: string) => void;
  onDeleteTask: (id: string) => void;
  onDragStart: (task: Task, date: string, index: number) => void;
  onDragEnd: () => void;
  onDragEnter: (date: string, index: number) => void;
  onDragLeave: () => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (date: string, index: number) => void;
}

export const CalendarGrid: React.FC<CalendarGridProps> = ({
  days,
  currentMonth,
  currentYear,
  tasks,
  holidays,
  searchQuery,
  dragState,
  onCreateTask,
  onUpdateTask,
  onDeleteTask,
  onDragStart,
  onDragEnd,
  onDragEnter,
  onDragLeave,
  onDragOver,
  onDrop
}) => {
  const weekDays = getWeekDays();
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const getTasksForDate = (date: Date) => {
    const dateStr = formatDate(date);
    return tasks
      .filter(task => task.date === dateStr)
      .filter(task => 
        !normalizedQuery || 
        task.text.toLowerCase().includes(normalizedQuery)
      )
      .sort((a, b) => a.order - b.order);
  };

  const getHolidaysForDate = (date: Date) => {
    const dateStr = formatDate(date);
    return holidays.filter(holiday => holiday.date === dateStr);
  };

  return (
    <GridContainer>
      <WeekDaysRow>
        {weekDays.map(day => (
          <WeekDay key={day}>{day}</WeekDay>
        ))}
      </WeekDaysRow>

      <DaysGrid>
        {days.map((day, index) => {
          if (!day) {
            return <div key={`empty-${index}`} style={{ display: 'none' }} className="empty-cell" />;
          }
          
          const dateStr = formatDate(day);
          const dayTasks = getTasksForDate(day);
          const dayHolidays = getHolidaysForDate(day);

          return (
            <DayCell
              key={dateStr}
              dayNumber={day.getDate()}
              isToday={isToday(day)}
              isCurrentMonth={isSameMonth(day, currentMonth, currentYear)}
              tasks={dayTasks}
              holidays={dayHolidays}
              isDraggingOver={dragState.draggingOver === dateStr}
              draggedTaskId={dragState.draggedItem?._id || null}
              draggingOverIndex={
                dragState.draggingOver === dateStr 
                  ? dragState.draggingOverIndex 
                  : null
              }
              onCreateTask={(text) => onCreateTask(dateStr, text)}
              onUpdateTask={onUpdateTask}
              onDeleteTask={onDeleteTask}
              onDragStart={(task, index) => onDragStart(task, dateStr, index)}
              onDragEnd={onDragEnd}
              onDragEnter={(index) => onDragEnter(dateStr, index)}
              onDragLeave={onDragLeave}
              onDragOver={onDragOver}
              onDrop={(index) => onDrop(dateStr, index)}
            />
          );
        })}
      </DaysGrid>
    </GridContainer>
  );
};
