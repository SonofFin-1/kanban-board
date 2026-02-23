import { useCallback } from 'react';
import type { Board, Card, Column } from '../types/kanban';
import { useLocalStorage } from './useLocalStorage';
import { generateId, createDefaultBoard } from '../lib/utils';

const STORAGE_KEY = 'kanban-board';

export interface UseKanbanBoardReturn {
  board: Board;
  addColumn: (title: string) => void;
  removeColumn: (columnId: string) => void;
  renameColumn: (columnId: string, title: string) => void;
  addCard: (columnId: string, card: Omit<Card, 'id' | 'createdAt'>) => void;
  removeCard: (columnId: string, cardId: string) => void;
  moveCard: (
    cardId: string,
    fromColumnId: string,
    toColumnId: string,
    newIndex?: number
  ) => void;
  reorderCards: (columnId: string, oldIndex: number, newIndex: number) => void;
}

export function useKanbanBoard(): UseKanbanBoardReturn {
  const [board, setBoard] = useLocalStorage<Board>(
    STORAGE_KEY,
    createDefaultBoard()
  );

  const addColumn = useCallback(
    (title: string) => {
      const newColumn: Column = {
        id: generateId(),
        title,
        cards: [],
      };

      setBoard((prev) => ({
        ...prev,
        columns: [...prev.columns, newColumn],
      }));
    },
    [setBoard]
  );

  const removeColumn = useCallback(
    (columnId: string) => {
      setBoard((prev) => ({
        ...prev,
        columns: prev.columns.filter((col) => col.id !== columnId),
      }));
    },
    [setBoard]
  );

  const renameColumn = useCallback(
    (columnId: string, title: string) => {
      setBoard((prev) => ({
        ...prev,
        columns: prev.columns.map((col) =>
          col.id === columnId ? { ...col, title } : col
        ),
      }));
    },
    [setBoard]
  );

  const addCard = useCallback(
    (columnId: string, card: Omit<Card, 'id' | 'createdAt'>) => {
      const newCard: Card = {
        ...card,
        id: generateId(),
        createdAt: Date.now(),
      };

      setBoard((prev) => ({
        ...prev,
        columns: prev.columns.map((col) =>
          col.id === columnId ? { ...col, cards: [...col.cards, newCard] } : col
        ),
      }));
    },
    [setBoard]
  );

  const removeCard = useCallback(
    (columnId: string, cardId: string) => {
      setBoard((prev) => ({
        ...prev,
        columns: prev.columns.map((col) =>
          col.id === columnId
            ? { ...col, cards: col.cards.filter((card) => card.id !== cardId) }
            : col
        ),
      }));
    },
    [setBoard]
  );

  const moveCard = useCallback(
    (
      cardId: string,
      fromColumnId: string,
      toColumnId: string,
      newIndex?: number
    ) => {
      setBoard((prev) => {
        // Find the card in the source column
        const fromColumn = prev.columns.find((col) => col.id === fromColumnId);
        if (!fromColumn) return prev;

        const cardToMove = fromColumn.cards.find((card) => card.id === cardId);
        if (!cardToMove) return prev;

        return {
          ...prev,
          columns: prev.columns.map((col) => {
            // Remove card from source column
            if (col.id === fromColumnId) {
              return {
                ...col,
                cards: col.cards.filter((card) => card.id !== cardId),
              };
            }

            // Add card to destination column
            if (col.id === toColumnId) {
              const newCards = [...col.cards];
              const insertIndex =
                newIndex !== undefined ? newIndex : newCards.length;
              newCards.splice(insertIndex, 0, cardToMove);
              return { ...col, cards: newCards };
            }

            return col;
          }),
        };
      });
    },
    [setBoard]
  );

  const reorderCards = useCallback(
    (columnId: string, oldIndex: number, newIndex: number) => {
      setBoard((prev) => ({
        ...prev,
        columns: prev.columns.map((col) => {
          if (col.id !== columnId) return col;

          const newCards = [...col.cards];
          const [movedCard] = newCards.splice(oldIndex, 1);
          newCards.splice(newIndex, 0, movedCard);

          return { ...col, cards: newCards };
        }),
      }));
    },
    [setBoard]
  );

  return {
    board,
    addColumn,
    removeColumn,
    renameColumn,
    addCard,
    removeCard,
    moveCard,
    reorderCards,
  };
}
