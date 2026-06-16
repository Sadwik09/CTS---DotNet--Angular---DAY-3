import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { CourseCardComponent } from '../course-card/course-card.component';
import { Course } from '../models/course.model';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, CourseCardComponent],
  templateUrl: './course-list.component.html',
  styleUrl: './course-list.component.css',
})
export class CourseListComponent implements OnInit {
  isLoading = true;

  courses: Course[] = [
    {
      id: 101,
      title: 'Angular Essentials',
      credits: 4,
      enrolled: true,
      gradeStatus: 'Passed',
      instructor: 'Dr. Maya Chen',
      schedule: 'Mon 9:00 AM',
      description: 'Build components, directives, and pipes with a clean standalone Angular workflow.',
      startDate: new Date('2026-07-15T09:00:00'),
      fee: 249,
      highlightColor: 'lightblue',
    },
    {
      id: 102,
      title: 'Data Structures Lab',
      credits: 3,
      enrolled: false,
      gradeStatus: 'Pending',
      instructor: 'Prof. Arun Patel',
      schedule: 'Wed 1:30 PM',
      description: 'Practice problem solving with queue, stack, and tree walkthroughs.',
      startDate: new Date('2026-07-19T13:30:00'),
      fee: 199,
      highlightColor: 'honeydew',
    },
    {
      id: 103,
      title: 'Database Design',
      credits: 5,
      enrolled: true,
      gradeStatus: 'Failed',
      instructor: 'Ms. Sara Gomez',
      schedule: 'Fri 11:00 AM',
      description: 'Model tables, constraints, and joins for real-world academic portals.',
      startDate: new Date('2026-07-22T11:00:00'),
      fee: 279,
      highlightColor: 'mistyrose',
    },
  ];

  ngOnInit(): void {
    setTimeout(() => {
      this.isLoading = false;
    }, 1500);
  }

  trackCourseById(_: number, course: Course): number {
    return course.id;
  }
}
