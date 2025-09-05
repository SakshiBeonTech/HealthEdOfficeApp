import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, switchMap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

import { AuthService } from './auth.service';
import { Patient } from '../dto/patient';

@Injectable()
export class PatientService {
  private url = 'patients';

  constructor(private http: HttpClient, private authService: AuthService) {}

  public getPatients(): Observable<Patient[]> {
    return this.http.get<Patient[]>(`${environment.apiUrl}/${this.url}`).pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.getPatients()),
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

  public getPatient(id: number): Observable<Patient> {
    return this.http
      .get<Patient>(`${environment.apiUrl}/${this.url}/${id}`)
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            const token = this.authService.getToken();
            if (token && token !== 'undefined') {
              return this.authService.refreshToken().pipe(
                switchMap(() => this.getPatient(id)),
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

  public createPatient(objJson: Patient): Observable<Patient> {
    return this.http
      .post<Patient>(`${environment.apiUrl}/${this.url}`, objJson)
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            const token = this.authService.getToken();
            if (token && token !== 'undefined') {
              return this.authService.refreshToken().pipe(
                switchMap(() => this.createPatient(objJson)),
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

  public updatePatient(id: number, objJson: Patient): Observable<Patient> {
    return this.http
      .patch<Patient>(`${environment.apiUrl}/${this.url}/${id}`, objJson)
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            const token = this.authService.getToken();
            if (token && token !== 'undefined') {
              return this.authService.refreshToken().pipe(
                switchMap(() => this.updatePatient(id, objJson)),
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

  public deletePatient(id: number): Observable<Patient> {
    return this.http
      .delete<Patient>(`${environment.apiUrl}/${this.url}/${id}`)
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            const token = this.authService.getToken();
            if (token && token !== 'undefined') {
              return this.authService.refreshToken().pipe(
                switchMap(() => this.deletePatient(id)),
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
