import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Category } from './models/category.interface';
import { CategoriesService } from './services/categories.service';
import { CoursesComponent } from './courses.component';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [CommonModule, FormsModule, CoursesComponent],
  templateUrl: './order.component.html',
  styleUrl: './order.component.css'
})
export class OrderComponent {
  selectedCatId: number = 0;
  totalOrderPrice: number = 0;

  constructor(private categoriesService: CategoriesService) {}

  get categories(): Category[] {
    return this.categoriesService.getAllCategories();
  }

  updateTotal(price: number) {
    this.totalOrderPrice += price;
  }
}
