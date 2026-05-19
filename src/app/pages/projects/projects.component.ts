import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProjectService } from '../../core/services/project.service';
import { AuthService } from '../../core/services/auth.service';
import { Project } from '../../core/models/project.model';
import { CardComponent } from './card.component';
import { FormModalComponent } from './form-modal.component';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, FormsModule, CardComponent, FormModalComponent],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  ps = inject(ProjectService);
  auth = inject(AuthService);

  viewMode = signal<'grid' | 'list'>('grid');
  editing = signal<Project | null>(null);
  formOpen = signal(false);
  search = '';

  openAdd() { this.editing.set(null); this.formOpen.set(true); }
  openEdit(p: Project) { this.editing.set(p); this.formOpen.set(true); }
  closeForm() { this.formOpen.set(false); this.editing.set(null); }

  onSave(data: Partial<Project>) {
    const e = this.editing();
    if (e) this.ps.update(e.id, data);
    else this.ps.add(data as Omit<Project, 'id' | 'createdAt'>);
    this.closeForm();
  }

  onDelete(id: string) {
    if (confirm('Видалити проєкт?')) this.ps.delete(id);
  }

  onSearch(v: string) { this.ps.setFilter({ search: v }); }
  toggleTag(t: string) {
    const cur = this.ps.filter().tech;
    this.ps.setFilter({ tech: cur.includes(t) ? cur.filter(x => x !== t) : [...cur, t] });
  }
  reset() { this.search = ''; this.ps.resetFilter(); }
}
