import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CourseListComponent } from './course-list/course-list.component';

@Component({
  selector: 'app-root',
  imports: [CommonModule, CourseListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly portalName = 'Student Course Portal';

  protected readonly featuredCourse = {
    title: 'Angular Foundations',
    startDate: new Date('2026-07-15T09:00:00'),
    fee: 189.95,
    enrollmentCount: 48.7,
  };
}
