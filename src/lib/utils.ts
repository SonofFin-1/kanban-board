import type { Board } from '../types/kanban';

export function generateId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  // Fallback for environments without crypto.randomUUID
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function createDefaultBoard(): Board {
  return {
    columns: [
      {
        id: generateId(),
        title: 'To Do',
        cards: [
          {
            id: generateId(),
            title: 'Set up CI/CD pipeline',
            description: 'Configure GitHub Actions for automated testing and deployment',
            createdAt: Date.now(),
          },
          {
            id: generateId(),
            title: 'Design database schema',
            description: 'Create ERD and define tables for user management module',
            createdAt: Date.now(),
          },
          {
            id: generateId(),
            title: 'Write API documentation',
            description: 'Document all REST endpoints using OpenAPI/Swagger',
            createdAt: Date.now(),
          },
          {
            id: generateId(),
            title: 'Add dark mode support',
            createdAt: Date.now(),
          },
        ],
      },
      {
        id: generateId(),
        title: 'In Progress',
        cards: [
          {
            id: generateId(),
            title: 'Implement user authentication',
            description: 'Add login, registration, and password reset functionality',
            createdAt: Date.now(),
          },
          {
            id: generateId(),
            title: 'Build dashboard components',
            description: 'Create reusable chart and stats card components',
            createdAt: Date.now(),
          },
        ],
      },
      {
        id: generateId(),
        title: 'Done',
        cards: [
          {
            id: generateId(),
            title: 'Project setup',
            description: 'Initialize React project with TypeScript and Tailwind CSS',
            createdAt: Date.now(),
          },
          {
            id: generateId(),
            title: 'Create Kanban board UI',
            description: 'Build drag-and-drop board with columns and cards',
            createdAt: Date.now(),
          },
          {
            id: generateId(),
            title: 'Add local storage persistence',
            createdAt: Date.now(),
          },
        ],
      },
    ],
  };
}
