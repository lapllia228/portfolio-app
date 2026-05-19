import { Injectable, signal, computed } from '@angular/core';
import { StorageService } from './storage.service';
import { Project, FilterState, DEMO_PROJECTS } from '../models/project.model';

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private _all = signal<Project[]>([]);
  private _filter = signal<FilterState>({ tech: [], search: '', sortBy: 'newest' });

  filter = this._filter.asReadonly();

  filtered = computed(() => {
    let list = [...this._all()];
    const f = this._filter();
    if (f.search.trim()) {
      const q = f.search.toLowerCase();
      list = list.filter(p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
    }
    if (f.tech.length) {
      list = list.filter(p => f.tech.some(t => p.techStack.includes(t)));
    }
    list.sort((a, b) =>
      f.sortBy === 'title' ? a.title.localeCompare(b.title) :
      f.sortBy === 'oldest' ? new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime() :
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    return list;
  });

  allTags = computed(() => {
    const tags = new Set<string>();
    this._all().forEach(p => p.techStack.forEach(t => tags.add(t)));
    return [...tags].sort();
  });

  constructor(private storage: StorageService) {
    const saved = this.storage.get<Project[]>('projects');
    this._all.set(saved?.length ? saved : DEMO_PROJECTS);
  }

  private save() { this.storage.set('projects', this._all()); }

  add(data: Omit<Project, 'id' | 'createdAt'>): Project {
    const p: Project = { ...data, id: Date.now().toString(), createdAt: new Date().toISOString() };
    this._all.update(list => [p, ...list]);
    this.save();
    return p;
  }

  update(id: string, data: Partial<Project>): void {
    this._all.update(list => list.map(p => p.id === id ? { ...p, ...data } : p));
    this.save();
  }

  delete(id: string): void {
    this._all.update(list => list.filter(p => p.id !== id));
    this.save();
  }

  setFilter(patch: Partial<FilterState>): void {
    this._filter.update(f => ({ ...f, ...patch }));
  }

  resetFilter(): void {
    this._filter.set({ tech: [], search: '', sortBy: 'newest' });
  }

  resetToDemo(): void {
    this._all.set(DEMO_PROJECTS);
    this.save();
  }
}
