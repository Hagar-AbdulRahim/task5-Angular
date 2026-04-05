import { Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { AboutUsComponent } from './about-us.component';
import { ContactUsComponent } from './contact-us.component';
import { OrderComponent } from './order.component';
import { InsertCourseComponent } from './insert-course.component';
import { NotFoundComponent } from './not-found.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutUsComponent },
  { path: 'contact', component: ContactUsComponent },
  { path: 'courses', component: OrderComponent },
  { path: 'insertcourse', component: InsertCourseComponent },
  { path: '**', component: NotFoundComponent }
];
