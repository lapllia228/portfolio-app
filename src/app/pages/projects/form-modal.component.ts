import { Component, Input, Output, EventEmitter, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { Project } from '../../core/models/project.model';

function urlVal(c: AbstractControl) {
  if (!c.value) return null;
  try { new URL(c.value); return null; } catch { return { url: true }; }
}

@Component({
  selector: 'app-form-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './form-modal.component.html',
  styleUrl: './form-modal.component.scss',
})
export class FormModalComponent implements OnInit {
  @Input() project: Project | null = null;
  @Output() save = new EventEmitter<Partial<Project>>();
  @Output() cancel = new EventEmitter<void>();

  private fb = inject(FormBuilder);
  tagInput = '';

  form = this.fb.group({
    title:       ['', [Validators.required, Validators.maxLength(100)]],
    description: ['', [Validators.required, Validators.maxLength(600)]],
    techStack:   [[] as string[], Validators.required],
    githubUrl:   ['', [Validators.required, urlVal]],
    liveUrl:     ['', [urlVal]],
    status:      ['published' as Project['status']],
    featured:    [false],
  });

  get isEdit() { return !!this.project; }
  get tags(): string[] { return (this.form.value.techStack as string[]) || []; }

  ngOnInit() {
    if (this.project) {
      this.form.patchValue({ ...this.project, liveUrl: this.project.liveUrl ?? '' });
    }
  }

  addTag(e: Event) {
    e.preventDefault();
    const v = this.tagInput.trim();
    if (v && !this.tags.includes(v)) this.form.patchValue({ techStack: [...this.tags, v] });
    this.tagInput = '';
  }

  removeTag(t: string) { this.form.patchValue({ techStack: this.tags.filter(x => x !== t) }); }

  err(f: string, e: string) { const c = this.form.get(f); return !!(c?.touched && c.hasError(e)); }

  submit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const v = this.form.value;
    this.save.emit({
      title: v.title!, description: v.description!, techStack: v.techStack as string[],
      githubUrl: v.githubUrl!, liveUrl: v.liveUrl || undefined,
      status: v.status as Project['status'], featured: v.featured ?? false,
    });
  }
}
