export type ProjectStatus = 'published' | 'draft' | 'archived';

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  status: ProjectStatus;
  featured?: boolean;
  createdAt: string;
}

export interface FilterState {
  tech: string[];
  search: string;
  sortBy: 'newest' | 'oldest' | 'title';
}

export const DEMO_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Portfolio Web App',
    description: 'Angular 21 SPA з LocalStorage persistence, CRUD операціями, темною темою та рольовою моделлю Автор/Гість.',
    techStack: ['Angular', 'TypeScript', 'SCSS', 'RxJS'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    status: 'published',
    featured: true,
    createdAt: '2025-05-01T10:00:00Z',
  },
  {
    id: '2',
    title: 'Task Manager API',
    description: 'REST API для менеджера задач з JWT авторизацією, валідацією та Swagger документацією. PostgreSQL + Express.',
    techStack: ['Node.js', 'TypeScript', 'PostgreSQL', 'Express'],
    githubUrl: 'https://github.com',
    status: 'published',
    createdAt: '2024-11-20T10:00:00Z',
  },
  {
    id: '3',
    title: 'E-Commerce UI Kit',
    description: 'Компонентна бібліотека: 30+ компонентів, темна тема, адаптивний дизайн, Storybook документація.',
    techStack: ['Angular', 'PrimeNG', 'SCSS', 'Storybook'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    status: 'published',
    createdAt: '2024-09-05T10:00:00Z',
  },
  {
    id: '4',
    title: 'Real-Time Chat',
    description: 'Мессенджер з WebSocket, кімнатами, онлайн-статусами та шифруванням. PWA з підтримкою офлайн-режиму.',
    techStack: ['Angular', 'Socket.io', 'Node.js', 'MongoDB'],
    githubUrl: 'https://github.com',
    status: 'published',
    createdAt: '2024-07-12T10:00:00Z',
  },
  {
    id: '5',
    title: 'Analytics Dashboard',
    description: 'Аналітичний дашборд з інтерактивними D3.js графіками, фільтрами та експортом звітів у PDF.',
    techStack: ['Angular', 'D3.js', 'TypeScript', 'SCSS'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    status: 'published',
    createdAt: '2024-05-20T10:00:00Z',
  },
  {
    id: '6',
    title: 'CI/CD Pipeline',
    description: 'GitHub Actions конфігурація для Angular: автоматичний білд, тести, деплой на Pages та Slack-нотифікації.',
    techStack: ['GitHub Actions', 'Docker', 'YAML', 'Nginx'],
    githubUrl: 'https://github.com',
    status: 'draft',
    createdAt: '2025-02-10T10:00:00Z',
  },
];
