import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SkillGroup {
  label: string;
  skills: string[];
}

interface TimelineItem {
  year: string;
  title: string;
  place: string;
  desc: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  skillGroups: SkillGroup[] = [
    { label: 'Frontend',   skills: ['Angular', 'TypeScript', 'RxJS', 'SCSS', 'HTML5'] },
    { label: 'Backend',    skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB'] },
    { label: 'Tooling',    skills: ['Git', 'Docker', 'GitHub Actions', 'Webpack', 'Vite'] },
    { label: 'Practices',  skills: ['SOLID', 'Clean Code', 'REST API', 'Agile', 'TDD'] },
  ];

  timeline: TimelineItem[] = [
    { year: '2025', title: 'Дипломна робота', place: 'Університет', desc: 'Розробка Angular SPA — портфоліо розробника з рольовою моделлю та CRUD операціями.' },
    { year: '2024', title: 'Frontend Developer', place: 'Pet Projects', desc: 'Розробка власних проєктів: REST API, UI-кіт компонентів, real-time chat на Socket.io.' },
    { year: '2023', title: 'Початок навчання Angular', place: 'Self-study', desc: 'Вивчення TypeScript, Angular, RxJS. Перші проєкти та Open Source контрибуції.' },
    { year: '2022', title: 'Бакалаврат — ІПЗ', place: 'Університет', desc: 'Вступ на спеціальність «Інженерія програмного забезпечення». Основи програмування.' },
  ];

  contacts = [
    { label: 'GitHub',    href: 'https://github.com',          icon: 'github' },
    { label: 'LinkedIn',  href: 'https://linkedin.com',         icon: 'linkedin' },
    { label: 'Email',     href: 'mailto:hello@example.com',     icon: 'mail' },
    { label: 'Telegram',  href: 'https://t.me/username',        icon: 'telegram' },
  ];
}
