import { Component, Input, Output, EventEmitter, OnInit, OnDestroy, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule, NgIf, NgForOf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Course } from './models/course.interface';
import { CoursesService } from './services/courses.service';
import { DiscountPipe } from './pipes/discount.pipe';
import { DisableAfterClickDirective } from './directives/disable-after-click.directive';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, FormsModule, DiscountPipe, DisableAfterClickDirective],
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css'],
})
export class CoursesComponent implements OnInit, OnChanges, OnDestroy {
  @Input() selectedCatId: number = 0;
  @Output() onCourseRegistered = new EventEmitter<number>();

  courseDate = new Date();
  filteredCourses: Course[] = [];
  private sub: Subscription | undefined;

  constructor(private coursesService: CoursesService) {}

  ngOnInit(): void {
    this.loadCourses();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedCatId']) {
      this.loadCourses();
    }
  }

  private loadCourses(): void {
    if (this.sub) {
      this.sub.unsubscribe();
    }
    this.sub = this.coursesService.getCoursesByCatID(this.selectedCatId).subscribe({
      next: (data) => {
        console.log('Courses loaded:', data);
        this.filteredCourses = data;
      },
      error: (err) => console.error('Error loading courses:', err)
    });
  }

  register(course: Course): void {
    if (course.seats > 0) {
      course.seats -= 1;
      this.onCourseRegistered.emit(course.price * 0.9);
    }
  }

  ngOnDestroy(): void {
    if (this.sub) {
      this.sub.unsubscribe();
    }
  }
}
