import { Injectable } from '@angular/core';
import { Category } from '../models/category.interface';

@Injectable({
  providedIn: 'root'
})
export class CategoriesService {
  private categories: Category[] = [
    { id: 1, name: 'Web Development' },
    { id: 2, name: 'Backend' },
    { id: 3, name: 'Design' }
  ];

  getAllCategories(): Category[] {
    return this.categories;
  }
}
