import { useState, useRef, useCallback } from 'react';

interface DragState {
  draggedItem: any | null;
  draggedFromDate: string | null;
  draggedIndex: number | null;
  draggingOver: string | null;
  draggingOverIndex: number | null;
}

export const useDragAndDrop = (onDrop: (item: any, fromDate: string, toDate: string, toIndex: number) => void) => {
  const [dragState, setDragState] = useState<DragState>({
    draggedItem: null,
    draggedFromDate: null,
    draggedIndex: null,
    draggingOver: null,
    draggingOverIndex: null
  });

  const dragCounter = useRef(0);

  const handleDragStart = useCallback((item: any, date: string, index: number) => {
    setDragState({
      draggedItem: item,
      draggedFromDate: date,
      draggedIndex: index,
      draggingOver: null,
      draggingOverIndex: null
    });
  }, []);

  const handleDragEnter = useCallback((date: string, index: number) => {
    dragCounter.current++;
    setDragState(prev => ({
      ...prev,
      draggingOver: date,
      draggingOverIndex: index
    }));
  }, []);

  const handleDragLeave = useCallback(() => {
    dragCounter.current--;
    if (dragCounter.current === 0) {
      setDragState(prev => ({
        ...prev,
        draggingOver: null,
        draggingOverIndex: null
      }));
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const handleDrop = useCallback((date: string, index: number) => {
    dragCounter.current = 0;
    
    if (dragState.draggedItem && dragState.draggedFromDate !== null) {
      onDrop(dragState.draggedItem, dragState.draggedFromDate, date, index);
    }

    setDragState({
      draggedItem: null,
      draggedFromDate: null,
      draggedIndex: null,
      draggingOver: null,
      draggingOverIndex: null
    });
  }, [dragState, onDrop]);

  const handleDragEnd = useCallback(() => {
    dragCounter.current = 0;
    setDragState({
      draggedItem: null,
      draggedFromDate: null,
      draggedIndex: null,
      draggingOver: null,
      draggingOverIndex: null
    });
  }, []);

  return {
    dragState,
    handleDragStart,
    handleDragEnter,
    handleDragLeave,
    handleDragOver,
    handleDrop,
    handleDragEnd
  };
};
