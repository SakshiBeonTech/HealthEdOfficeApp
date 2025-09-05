import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, switchMap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

import { AuthService } from './auth.service';
import { PatientClinicalCodeMap } from '../dto/patientClinicalCodeMap';

@Injectable()
export class PatientClinicalCodeMapService {
  private url = 'patientClinicalCodeMaps';

  constructor(private http: HttpClient, private authService: AuthService) {}

  public getPatientClinicalCodeMaps(): Observable<PatientClinicalCodeMap[]> {
    return this.http.get<PatientClinicalCodeMap[]>(`${environment.apiUrl}/${this.url}`).pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.getPatientClinicalCodeMaps()),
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

  public getPatientClinicalCodeMap(id: number): Observable<PatientClinicalCodeMap> {
    return this.http
      .get<PatientClinicalCodeMap>(`${environment.apiUrl}/${this.url}/${id}`)
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            const token = this.authService.getToken();
            if (token && token !== 'undefined') {
              return this.authService.refreshToken().pipe(
                switchMap(() => this.getPatientClinicalCodeMap(id)),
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

  public createPatientClinicalCodeMap(objJson: PatientClinicalCodeMap): Observable<PatientClinicalCodeMap> {
    return this.http
      .post<PatientClinicalCodeMap>(`${environment.apiUrl}/${this.url}`, objJson)
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            const token = this.authService.getToken();
            if (token && token !== 'undefined') {
              return this.authService.refreshToken().pipe(
                switchMap(() => this.createPatientClinicalCodeMap(objJson)),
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

  public updatePatientClinicalCodeMap(id: number, objJson: PatientClinicalCodeMap): Observable<PatientClinicalCodeMap> {
    return this.http
      .patch<PatientClinicalCodeMap>(`${environment.apiUrl}/${this.url}/${id}`, objJson)
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            const token = this.authService.getToken();
            if (token && token !== 'undefined') {
              return this.authService.refreshToken().pipe(
                switchMap(() => this.updatePatientClinicalCodeMap(id, objJson)),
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

  public deletePatientClinicalCodeMap(id: number): Observable<PatientClinicalCodeMap> {
    return this.http
      .delete<PatientClinicalCodeMap>(`${environment.apiUrl}/${this.url}/${id}`)
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            const token = this.authService.getToken();
            if (token && token !== 'undefined') {
              return this.authService.refreshToken().pipe(
                switchMap(() => this.deletePatientClinicalCodeMap(id)),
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
