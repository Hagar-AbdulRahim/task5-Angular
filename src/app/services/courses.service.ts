import { Injectable } from '@angular/core';
import { Course } from '../models/course.interface';

@Injectable({
  providedIn: 'root'
})
export class CoursesService {
  private courses: Course[] = [
    {
      id: 1,
      title: 'Introduction to Angular',
      instructor: 'Sara Ali',
      price: 250,
      seats: 5,
      Image: 'https://dummyimage.com/320x220/1976d2/ffffff&text=Angular',
      catId: 1,
      category: 'Web Development',
    },
    {
      id: 2,
      title: 'Reactive Programming with RxJS',
      instructor: 'Omar Khalid',
      price: 200,
      seats: 2,
      Image: 'https://dummyimage.com/320x220/039be5/ffffff&text=RxJS',
      catId: 1,
      category: 'Web Development',
    },
    {
      id: 3,
      title: 'Node.js API Development',
      instructor: 'Mona Said',
      price: 180,
      seats: 1,
      Image: 'https://dummyimage.com/320x220/00796b/ffffff&text=Node.js',
      catId: 2,
      category: 'Backend',
    },
    {
      id: 4,
      title: 'UI/UX Fundamentals',
      instructor: 'Hassan Youssef',
      price: 150,
      seats: 0,
      Image: 'https://dummyimage.com/320x220/ef6c00/ffffff&text=UI/UX',
      catId: 3,
      category: 'Design',
    },
    {
      id: 5,
      title: 'Full-Stack Project Workflow',
      instructor: 'Nadine Farid',
      price: 300,
      seats: 4,
      Image: 'https://dummyimage.com/320x220/6a1b9a/ffffff&text=Full-stack',
      catId: 2,
      category: 'Backend',
    },
  ];

  getCoursesByCatID(catID: number): Course[] {
    if (catID === 0) return this.courses;
    return this.courses.filter(c => c.catId == catID);
  }

  getCourseByID(courseID: number): Course | undefined {
    return this.courses.find(c => c.id === courseID);
  }
}
