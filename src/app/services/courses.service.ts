import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Course } from '../models/course.interface';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CoursesService {
  private apiUrl = `${environment.apiBaseUrl}courses`;

  constructor(private http: HttpClient) {}

  getAllCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(this.apiUrl);
  }

  getCoursesByCatID(catID: number): Observable<Course[]> {
    if (catID === 0) {
      return this.getAllCourses();
    }
    return this.http.get<Course[]>(`${this.apiUrl}?catId=${catID}`);
  }

  getCourseByID(courseID: number): Observable<Course> {
    return this.http.get<Course>(`${this.apiUrl}/${courseID}`);
  }

  addCourse(course: Course): Observable<Course> {
    return this.http.post<Course>(this.apiUrl, course);
  }
}
