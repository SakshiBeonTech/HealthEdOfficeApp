import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, switchMap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

import { AuthService } from './auth.service';
import { ClientProfile } from '../dto/clientProfile';

@Injectable()
export class ClientProfileService {
  private url = 'clientProfiles';

  constructor(private http: HttpClient, private authService: AuthService) {}

  public getClientProfiles(): Observable<ClientProfile[]> {
    return this.http.get<ClientProfile[]>(`${environment.apiUrl}/${this.url}`)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.getClientProfiles()),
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

  public getClientProfile(id: number): Observable<ClientProfile> {
    return this.http.get<ClientProfile>(`${environment.apiUrl}/${this.url}/${id}`)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.getClientProfile(id)),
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

  public createClientProfile(objJson: ClientProfile): Observable<ClientProfile> {
    return this.http.post<ClientProfile>(`${environment.apiUrl}/${this.url}`, objJson)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.createClientProfile(objJson)),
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

  public updateClientProfile(id: number, objJson: ClientProfile): Observable<ClientProfile> {
    return this.http.patch<ClientProfile>(`${environment.apiUrl}/${this.url}/${id}`, objJson)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.updateClientProfile(id, objJson)),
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

  public deleteClientProfile(id: number): Observable<ClientProfile> {
    return this.http.delete<ClientProfile>(`${environment.apiUrl}/${this.url}/${id}`)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.deleteClientProfile(id)),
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
