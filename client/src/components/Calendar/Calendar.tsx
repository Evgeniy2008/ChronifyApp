import React, { useEffect, useMemo, useState } from 'react';
import { useTasks } from '../../hooks/useTasks';
import { useHolidays } from '../../hooks/useHolidays';
import { useDragAndDrop } from '../../hooks/useDragAndDrop';
import { CalendarGrid } from './CalendarGrid';
import { ThemeToggle } from './ThemeToggle';
import { CountryPicker } from './CountryPicker';
import { Task, User } from '../../types';
import { getDaysInMonth, getMonthName } from '../../utils/dateUtils';
import {
  CalendarContainer,
  Header,
  Title,
  Controls,
  ActionButton,
  MonthNav,
  MonthLabel,
  IconButton,
  RightControls,
  UserBadge,
  SearchInput,
  TitleBlock
} from './Calendar.styles';

interface CalendarProps {
  user: User;
  onLogout: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const Calendar: React.FC<CalendarProps> = ({ user, onLogout, theme, onToggleTheme }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('UA');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const { tasks, createTask, updateTask, deleteTask, reorderTasks } = useTasks();
  const { holidays } = useHolidays(currentYear, selectedCountry);

  const days = useMemo(
    () => getDaysInMonth(currentYear, currentMonth),
    [currentYear, currentMonth]
  );

  const matchedTasks = useMemo(() => {
    if (!normalizedQuery) {
      return [] as Task[];
    }

    return tasks
      .filter(task => task.text.toLowerCase().includes(normalizedQuery))
      .sort((a, b) => a.date.localeCompare(b.date) || a.order - b.order);
  }, [tasks, normalizedQuery]);

  useEffect(() => {
    if (!normalizedQuery || matchedTasks.length === 0) {
      return;
    }

    const firstMatchDate = new Date(`${matchedTasks[0].date}T00:00:00`);

    if (
      firstMatchDate.getFullYear() !== currentYear ||
      firstMatchDate.getMonth() !== currentMonth
    ) {
      setCurrentDate(firstMatchDate);
    }
  }, [normalizedQuery, matchedTasks, currentMonth, currentYear]);

  const handleDrop = (task: Task, fromDate: string, toDate: string, toIndex: number) => {
    const tasksOnTargetDate = tasks
      .filter(t => t.date === toDate && t._id !== task._id)
      .sort((a, b) => a.order - b.order);

    const updatedTasks = [...tasks];
    const taskIndex = updatedTasks.findIndex(t => t._id === task._id);
    
    if (taskIndex !== -1) {
      updatedTasks[taskIndex] = {
        ...task,
        date: toDate,
        order: toIndex
      };
    }

    tasksOnTargetDate.forEach((t, idx) => {
      const globalIdx = updatedTasks.findIndex(ut => ut._id === t._id);
      if (globalIdx !== -1) {
        updatedTasks[globalIdx] = {
          ...t,
          order: idx >= toIndex ? idx + 1 : idx
        };
      }
    });

    const tasksOnSourceDate = tasks
      .filter(t => t.date === fromDate && t._id !== task._id)
      .sort((a, b) => a.order - b.order);

    tasksOnSourceDate.forEach((t, idx) => {
      const globalIdx = updatedTasks.findIndex(ut => ut._id === t._id);
      if (globalIdx !== -1) {
        updatedTasks[globalIdx] = {
          ...t,
          order: idx
        };
      }
    });

    reorderTasks(updatedTasks);
  };

  const {
    dragState,
    handleDragStart,
    handleDragEnter,
    handleDragLeave,
    handleDragOver,
    handleDrop: handleDropEvent,
    handleDragEnd
  } = useDragAndDrop(handleDrop);

  const handleCreateTask = async (date: string, text: string) => {
    const tasksOnDate = tasks.filter(t => t.date === date);
    const maxOrder = tasksOnDate.length > 0 
      ? Math.max(...tasksOnDate.map(t => t.order)) 
      : -1;
    
    await createTask({
      text,
      date,
      order: maxOrder + 1
    });
  };

  const handleUpdateTask = async (id: string, text: string) => {
    await updateTask(id, { text });
  };

  const handleDeleteTask = async (id: string) => {
    const task = tasks.find(t => t._id === id);
    if (!task) return;

    await deleteTask(id);

    const remainingTasks = tasks
      .filter(t => t.date === task.date && t._id !== id)
      .sort((a, b) => a.order - b.order);

    const reorderedTasks = remainingTasks.map((t, idx) => ({
      ...t,
      order: idx
    }));

    if (reorderedTasks.length > 0) {
      const allTasks = tasks.filter(t => t.date !== task.date || t._id === id);
      reorderTasks([...allTasks, ...reorderedTasks]);
    }
  };

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  return (
    <CalendarContainer>
      <Header>
        <TitleBlock>
          <Title>Chronify</Title>
          <UserBadge>{user.name}</UserBadge>
        </TitleBlock>
        <Controls>
          <SearchInput
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <MonthNav>
            <IconButton onClick={goToPreviousMonth} aria-label="Previous month">◀</IconButton>
            <MonthLabel>{getMonthName(currentMonth)} {currentYear}</MonthLabel>
            <IconButton onClick={goToNextMonth} aria-label="Next month">▶</IconButton>
          </MonthNav>
          <RightControls>
            <CountryPicker selectedCountry={selectedCountry} onCountryChange={setSelectedCountry} />
            <ActionButton onClick={goToToday}>Today</ActionButton>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <ActionButton onClick={onLogout}>Logout</ActionButton>
          </RightControls>
        </Controls>
      </Header>

      <CalendarGrid
        days={days}
        currentMonth={currentMonth}
        currentYear={currentYear}
        tasks={tasks}
        holidays={holidays}
        searchQuery={searchQuery}
        dragState={dragState}
        onCreateTask={handleCreateTask}
        onUpdateTask={handleUpdateTask}
        onDeleteTask={handleDeleteTask}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDropEvent}
      />
    </CalendarContainer>
  );
};
