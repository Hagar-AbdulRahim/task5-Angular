import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CoursesService } from './services/courses.service';
import { CategoriesService } from './services/categories.service';
import { Course } from './models/course.interface';
import { Category } from './models/category.interface';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-insert-course',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './insert-course.component.html',
  styleUrl: './insert-course.component.css'
})
export class InsertCourseComponent implements OnInit {
  newCourse: Course = {
    id: 0,
    title: '',
    instructor: '',
    price: 0,
    seats: 0,
    Image: 'https://dummyimage.com/320x220/cccccc/ffffff&text=New+Course',
    catId: 0,
    category: ''
  };

  categories: Category[] = [];
  private sub: Subscription | undefined;

  constructor(
    private coursesService: CoursesService,
    private categoriesService: CategoriesService,
    public router: Router
  ) {}

  ngOnInit(): void {
    this.sub = this.categoriesService.getAllCategories().subscribe({
      next: (data) => (this.categories = data),
      error: (err) => console.error('Error fetching categories:', err)
    });
  }

  onSubmit(): void {
    const selectedCat = this.categories.find(c => c.id == this.newCourse.catId);
    if (selectedCat) {
      this.newCourse.category = selectedCat.name;
    }

    this.coursesService.addCourse(this.newCourse).subscribe({
      next: (res) => {
        console.log('Course added successfully:', res);
        this.router.navigate(['/courses']);
      },
      error: (err) => console.error('Error adding course:', err)
    });
  }

  cancel(): void {
    this.router.navigate(['/courses']);
  }

  ngOnDestroy(): void {
    if (this.sub) {
      this.sub.unsubscribe();
    }
  }
}
