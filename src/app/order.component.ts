import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Category } from './models/category.interface';
import { CategoriesService } from './services/categories.service';
import { CoursesComponent } from './courses.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [CommonModule, FormsModule, CoursesComponent],
  templateUrl: './order.component.html',
  styleUrl: './order.component.css'
})
export class OrderComponent implements OnInit, OnDestroy {
  selectedCatId: number = 0;
  totalOrderPrice: number = 0;
  categories: Category[] = [];
  private sub: Subscription | undefined;

  constructor(private categoriesService: CategoriesService) {}

  ngOnInit(): void {
    this.sub = this.categoriesService.getAllCategories().subscribe({
      next: (data) => (this.categories = data),
      error: (err) => console.error('Error fetching categories:', err)
    });
  }

  updateTotal(price: number) {
    this.totalOrderPrice += price;
  }

  ngOnDestroy(): void {
    if (this.sub) {
      this.sub.unsubscribe();
    }
  }
}
