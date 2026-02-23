import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Trash2 } from 'lucide-react';
import type { Card as CardType } from '../../types/kanban';

interface CardProps {
  card: CardType;
  onDelete: () => void;
}

export function Card({ card, onDelete }: CardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`group relative rounded-lg border border-gray-200 bg-white p-4 hover:shadow-md transition-shadow ${
        isDragging ? 'shadow-lg' : 'shadow-sm'
      } cursor-grab active:cursor-grabbing`}
    >
      <div className="pr-6">
        <h4 className="text-lg font-medium text-gray-900">{card.title}</h4>
        {card.description && (
          <p className="mt-1 text-base text-gray-500 line-clamp-2">
            {card.description}
          </p>
        )}
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        className="absolute right-2 top-2 rounded p-1 text-gray-400 opacity-0 transition-opacity hover:bg-gray-100 hover:text-red-500 group-hover:opacity-100"
        aria-label="Delete card"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}
