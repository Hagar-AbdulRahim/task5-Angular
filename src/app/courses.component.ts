import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule, NgIf, NgForOf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Course } from './models/course.interface';
import { CoursesService } from './services/courses.service';
import { DiscountPipe } from './pipes/discount.pipe';
import { DisableAfterClickDirective } from './directives/disable-after-click.directive';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, FormsModule, DiscountPipe, DisableAfterClickDirective],
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css'],
})
export class CoursesComponent {
  @Input() selectedCatId: number = 0;
  @Output() onCourseRegistered = new EventEmitter<number>();

  courseDate = new Date();

  constructor(private coursesService: CoursesService) {}

  get courses(): Course[] {
    return this.coursesService.getCoursesByCatID(0);
  }

  get filteredCourses(): Course[] {
    return this.coursesService.getCoursesByCatID(this.selectedCatId);
  }

  register(course: Course): void {
    if (course.seats > 0) {
      course.seats -= 1;
      this.onCourseRegistered.emit(course.price * 0.9);
    }
  }
}
