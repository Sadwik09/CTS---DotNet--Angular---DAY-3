import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { CreditLabelPipe } from '../credit-label.pipe';
import { HighlightDirective } from '../highlight.directive';
import { Course } from '../models/course.model';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [CommonModule, CreditLabelPipe, HighlightDirective],
  templateUrl: './course-card.component.html',
  styleUrl: './course-card.component.css',
})
export class CourseCardComponent {
  @Input({ required: true }) course!: Course;

  isExpanded = false;

  get cardClasses(): Record<string, boolean> {
    return {
      'is-enrolled': this.course.enrolled,
      'is-full': (this.course.credits ?? 0) >= 4,
      'is-expanded': this.isExpanded,
    };
  }

  get borderStyle(): Record<string, string> {
    return {
      borderLeftColor: this.statusColor,
    };
  }

  get statusColor(): string {
    switch (this.course.gradeStatus) {
      case 'Passed':
        return 'var(--success)';
      case 'Failed':
        return 'var(--danger)';
      default:
        return 'var(--neutral)';
    }
  }

  toggleDetails(): void {
    this.isExpanded = !this.isExpanded;
  }
}
