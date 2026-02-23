import { useState } from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Plus, X } from 'lucide-react';
import type { Column as ColumnType } from '../../types/kanban';
import { Card } from './Card';
import { AddCardForm } from './AddCardForm';

interface ColumnProps {
  column: ColumnType;
  onAddCard: (columnId: string, title: string, description?: string) => void;
  onDeleteCard: (columnId: string, cardId: string) => void;
  onDeleteColumn: (columnId: string) => void;
  onRenameColumn: (columnId: string, newTitle: string) => void;
}

export function Column({
  column,
  onAddCard,
  onDeleteCard,
  onDeleteColumn,
  onRenameColumn,
}: ColumnProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(column.title);
  const [showAddForm, setShowAddForm] = useState(false);

  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  const handleTitleDoubleClick = () => {
    setEditTitle(column.title);
    setIsEditing(true);
  };

  const handleTitleBlur = () => {
    if (editTitle.trim() && editTitle.trim() !== column.title) {
      onRenameColumn(column.id, editTitle.trim());
    } else {
      setEditTitle(column.title);
    }
    setIsEditing(false);
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleTitleBlur();
    } else if (e.key === 'Escape') {
      setEditTitle(column.title);
      setIsEditing(false);
    }
  };

  const handleAddCard = (title: string, description?: string) => {
    onAddCard(column.id, title, description);
    setShowAddForm(false);
  };

  return (
    <div className="flex w-[340px] shrink-0 flex-col rounded-lg bg-white shadow-sm border border-gray-200">
      {/* Column Header */}
      <div className="flex items-center justify-between p-3 pb-2">
        {isEditing ? (
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleTitleBlur}
            onKeyDown={handleTitleKeyDown}
            className="flex-1 rounded border border-blue-500 px-2 py-1 text-xl font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500"
            autoFocus
          />
        ) : (
          <h3
            onDoubleClick={handleTitleDoubleClick}
            className="flex-1 cursor-pointer text-xl font-semibold text-gray-700"
          >
            {column.title}
          </h3>
        )}
        <button
          onClick={() => onDeleteColumn(column.id)}
          className="ml-2 rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          aria-label="Delete column"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Cards Container */}
      <div
        ref={setNodeRef}
        className={`flex-1 space-y-2 overflow-y-auto p-3 pt-1 ${
          isOver ? 'bg-blue-50' : ''
        }`}
      >
        <SortableContext
          items={column.cards.map((card) => card.id)}
          strategy={verticalListSortingStrategy}
        >
          {column.cards.map((card) => (
            <Card
              key={card.id}
              card={card}
              onDelete={() => onDeleteCard(column.id, card.id)}
            />
          ))}
        </SortableContext>

        {/* Add Card Form */}
        {showAddForm && (
          <AddCardForm
            onSubmit={handleAddCard}
            onCancel={() => setShowAddForm(false)}
          />
        )}
      </div>

      {/* Add Card Button */}
      {!showAddForm && (
        <button
          onClick={() => setShowAddForm(true)}
          className="m-3 mt-1 flex items-center justify-center gap-2 rounded-lg py-3 text-lg text-gray-500 hover:bg-gray-100 hover:text-gray-700"
        >
          <Plus className="h-5 w-5" />
          Add card
        </button>
      )}
    </div>
  );
}
