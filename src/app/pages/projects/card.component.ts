import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../../core/models/project.model';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
})
export class CardComponent {
  @Input({ required: true }) project!: Project;
  @Input() viewMode: 'grid' | 'list' = 'grid';
  @Output() edit = new EventEmitter<Project>();
  @Output() delete = new EventEmitter<string>();

  auth = inject(AuthService);

  get statusLabel() {
    return { published: 'Live', draft: 'Draft', archived: 'Archived' }[this.project.status];
  }

  get date() {
    return new Date(this.project.createdAt).toLocaleDateString('uk-UA', { year: 'numeric', month: 'short' });
  }

  open(url?: string) { if (url) window.open(url, '_blank', 'noopener'); }
}
