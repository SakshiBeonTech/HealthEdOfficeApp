import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, switchMap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

import { AuthService } from './auth.service';
import { Course } from '../dto/course';

@Injectable()
export class CourseService {
  private url = 'courses';

  constructor(private http: HttpClient, private authService: AuthService) {}

  public getCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(`${environment.apiUrl}/${this.url}`)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.getCourses()),
              catchError((refreshError) => throwError(refreshError))
            );
          }
          else {
            return throwError(error);
          }
        }
        else {
          return throwError(error);
        }
      })
    );
  }

  public getCourse(id: number): Observable<Course> {
    return this.http.get<Course>(`${environment.apiUrl}/${this.url}/${id}`)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.getCourse(id)),
              catchError((refreshError) => throwError(refreshError))
            );
          }
          else {
            return throwError(error);
          }
        }
        else {
          return throwError(error);
        }
      })
    );
  }

  public createCourse(objJson: Course): Observable<Course> {
    return this.http.post<Course>(`${environment.apiUrl}/${this.url}`, objJson)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.createCourse(objJson)),
              catchError((refreshError) => throwError(refreshError))
            );
          }
          else {
            return throwError(error);
          }
        }
        else {
          return throwError(error);
        }
      })
    );
  }

  public updateCourse(id: number, objJson: Course): Observable<Course> {
    return this.http.patch<Course>(`${environment.apiUrl}/${this.url}/${id}`, objJson)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.updateCourse(id, objJson)),
              catchError((refreshError) => throwError(refreshError))
            );
          }
          else {
            return throwError(error);
          }
        }
        else {
          return throwError(error);
        }
      })
    );
  }

  public deleteCourse(id: number): Observable<Course> {
    return this.http.delete<Course>(`${environment.apiUrl}/${this.url}/${id}`)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.deleteCourse(id)),
              catchError((refreshError) => throwError(refreshError))
            );
          }
          else {
            return throwError(error);
          }
        }
        else {
          return throwError(error);
        }
      })
    );
  }
}
