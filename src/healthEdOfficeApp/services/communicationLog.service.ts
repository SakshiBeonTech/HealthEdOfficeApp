import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, switchMap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

import { AuthService } from './auth.service';
import { CommunicationLog } from '../dto/communicationLog';

@Injectable()
export class CommunicationLogService {
  private url = 'communicationLogs';

  constructor(private http: HttpClient, private authService: AuthService) {}

  public getCommunicationLogs(): Observable<CommunicationLog[]> {
    return this.http.get<CommunicationLog[]>(`${environment.apiUrl}/${this.url}`)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.getCommunicationLogs()),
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

  public getCommunicationLog(id: number): Observable<CommunicationLog> {
    return this.http.get<CommunicationLog>(`${environment.apiUrl}/${this.url}/${id}`)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.getCommunicationLog(id)),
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

  public createCommunicationLog(objJson: CommunicationLog): Observable<CommunicationLog> {
    return this.http.post<CommunicationLog>(`${environment.apiUrl}/${this.url}`, objJson)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.createCommunicationLog(objJson)),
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

  public updateCommunicationLog(id: number, objJson: CommunicationLog): Observable<CommunicationLog> {
    return this.http.patch<CommunicationLog>(`${environment.apiUrl}/${this.url}/${id}`, objJson)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.updateCommunicationLog(id, objJson)),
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

  public deleteCommunicationLog(id: number): Observable<CommunicationLog> {
    return this.http.delete<CommunicationLog>(`${environment.apiUrl}/${this.url}/${id}`)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.deleteCommunicationLog(id)),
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
