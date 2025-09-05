import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, switchMap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

import { AuthService } from './auth.service';
import { Speciality } from '../dto/speciality';

@Injectable()
export class SpecialityService {
  private url = 'specialties';

  constructor(private http: HttpClient, private authService: AuthService) {}

  public getSpecialitys(): Observable<Speciality[]> {
    return this.http.get<Speciality[]>(`${environment.apiUrl}/${this.url}`).pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.getSpecialitys()),
              catchError((refreshError) => throwError(refreshError))
            );
          } else {
            return throwError(error);
          }
        } else {
          return throwError(error);
        }
      })
    );
  }

  public getspecialties(id: number): Observable<Speciality> {
    return this.http
      .get<Speciality>(`${environment.apiUrl}/${this.url}/${id}`)
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            const token = this.authService.getToken();
            if (token && token !== 'undefined') {
              return this.authService.refreshToken().pipe(
                switchMap(() => this.getspecialties(id)),
                catchError((refreshError) => throwError(refreshError))
              );
            } else {
              return throwError(error);
            }
          } else {
            return throwError(error);
          }
        })
      );
  }

  public createSpeciality(objJson: Speciality): Observable<Speciality> {
    return this.http
      .post<Speciality>(`${environment.apiUrl}/${this.url}`, objJson)
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            const token = this.authService.getToken();
            if (token && token !== 'undefined') {
              return this.authService.refreshToken().pipe(
                switchMap(() => this.createSpeciality(objJson)),
                catchError((refreshError) => throwError(refreshError))
              );
            } else {
              return throwError(error);
            }
          } else {
            return throwError(error);
          }
        })
      );
  }

  public updateSpeciality(id: number, objJson: Speciality): Observable<Speciality> {
    return this.http
      .patch<Speciality>(`${environment.apiUrl}/${this.url}/${id}`, objJson)
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            const token = this.authService.getToken();
            if (token && token !== 'undefined') {
              return this.authService.refreshToken().pipe(
                switchMap(() => this.updateSpeciality(id, objJson)),
                catchError((refreshError) => throwError(refreshError))
              );
            } else {
              return throwError(error);
            }
          } else {
            return throwError(error);
          }
        })
      );
  }

  public deleteSpeciality(id: number): Observable<Speciality> {
    return this.http
      .delete<Speciality>(`${environment.apiUrl}/${this.url}/${id}`)
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            const token = this.authService.getToken();
            if (token && token !== 'undefined') {
              return this.authService.refreshToken().pipe(
                switchMap(() => this.deleteSpeciality(id)),
                catchError((refreshError) => throwError(refreshError))
              );
            } else {
              return throwError(error);
            }
          } else {
            return throwError(error);
          }
        })
      );
  }
}
