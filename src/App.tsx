import { useKanbanBoard } from './hooks/useKanbanBoard'
import { Board } from './components/kanban/Board'
import { LayoutDashboard } from 'lucide-react'

function App() {
  const {
    board,
    addColumn,
    removeColumn,
    renameColumn,
    addCard,
    removeCard,
    moveCard,
  } = useKanbanBoard()

  const handleAddCard = (columnId: string, title: string, description?: string) => {
    addCard(columnId, { title, description })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <LayoutDashboard className="h-12 w-12 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-900">Kanban Board</h1>
          </div>
        </div>
      </header>

      <main className="p-6">
        <Board
          board={board}
          onAddColumn={addColumn}
          onDeleteColumn={removeColumn}
          onRenameColumn={renameColumn}
          onAddCard={handleAddCard}
          onDeleteCard={removeCard}
          onMoveCard={moveCard}
        />
      </main>
    </div>
  )
}

export default App
