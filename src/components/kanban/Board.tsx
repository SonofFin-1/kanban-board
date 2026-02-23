import { useState } from 'react';
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import type { DragEndEvent } from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { Plus } from 'lucide-react';
import type { Board as BoardType } from '../../types/kanban';
import { Column } from './Column';
import { AddColumnForm } from './AddColumnForm';

interface BoardProps {
  board: BoardType;
  onAddColumn: (title: string) => void;
  onDeleteColumn: (columnId: string) => void;
  onRenameColumn: (columnId: string, newTitle: string) => void;
  onAddCard: (columnId: string, title: string, description?: string) => void;
  onDeleteCard: (columnId: string, cardId: string) => void;
  onMoveCard: (
    cardId: string,
    fromColumnId: string,
    toColumnId: string,
    newIndex: number
  ) => void;
}

export function Board({
  board,
  onAddColumn,
  onDeleteColumn,
  onRenameColumn,
  onAddCard,
  onDeleteCard,
  onMoveCard,
}: BoardProps) {
  const [showAddColumnForm, setShowAddColumnForm] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // Find the source column (the column containing the dragged card)
    let sourceColumn = board.columns.find((column) =>
      column.cards.some((card) => card.id === activeId)
    );

    if (!sourceColumn) return;

    // Find the destination column
    // The overId could be either a card id or a column id
    let destinationColumn = board.columns.find((column) => column.id === overId);

    // If overId is a card, find the column containing that card
    if (!destinationColumn) {
      destinationColumn = board.columns.find((column) =>
        column.cards.some((card) => card.id === overId)
      );
    }

    if (!destinationColumn) return;

    // Calculate the new index
    let newIndex: number;

    if (overId === destinationColumn.id) {
      // Dropped on the column itself (empty area), add to the end
      newIndex = destinationColumn.cards.length;
    } else {
      // Dropped on another card, find its index
      const overCardIndex = destinationColumn.cards.findIndex(
        (card) => card.id === overId
      );

      if (sourceColumn.id === destinationColumn.id) {
        // Same column - position relative to the over card
        const activeCardIndex = sourceColumn.cards.findIndex(
          (card) => card.id === activeId
        );
        newIndex = activeCardIndex < overCardIndex ? overCardIndex : overCardIndex;
      } else {
        // Different column - insert at the position of the over card
        newIndex = overCardIndex;
      }
    }

    // Only call onMoveCard if something changed
    if (
      sourceColumn.id !== destinationColumn.id ||
      sourceColumn.cards.findIndex((card) => card.id === activeId) !== newIndex
    ) {
      onMoveCard(activeId, sourceColumn.id, destinationColumn.id, newIndex);
    }
  };

  const handleAddColumn = (title: string) => {
    onAddColumn(title);
    setShowAddColumnForm(false);
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragEnd={handleDragEnd}
    >
      <div className="flex h-full gap-4 overflow-x-auto p-4">
        {board.columns.map((column) => (
          <Column
            key={column.id}
            column={column}
            onAddCard={onAddCard}
            onDeleteCard={onDeleteCard}
            onDeleteColumn={onDeleteColumn}
            onRenameColumn={onRenameColumn}
          />
        ))}

        {/* Add Column */}
        {showAddColumnForm ? (
          <AddColumnForm
            onSubmit={handleAddColumn}
            onCancel={() => setShowAddColumnForm(false)}
          />
        ) : (
          <button
            onClick={() => setShowAddColumnForm(true)}
            className="flex h-fit w-[340px] shrink-0 items-center justify-center gap-2 rounded-lg bg-white border-2 border-dashed border-gray-300 p-4 text-lg text-gray-500 hover:bg-gray-50 hover:text-gray-700"
          >
            <Plus className="h-5 w-5" />
            Add column
          </button>
        )}
      </div>
    </DndContext>
  );
}
