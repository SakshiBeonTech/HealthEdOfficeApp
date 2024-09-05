import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, switchMap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { MasterQuery } from '../dto/masterquery';
import { AuthService } from './auth.service';

@Injectable()
export class MasterQueryService {
  private url = 'masterQueries';

  constructor(private http: HttpClient, private authService: AuthService) {}

  public getMasterQueries(): Observable<MasterQuery[]> {
    return this.http.get<MasterQuery[]>(`${environment.apiUrl}/${this.url}`)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.getMasterQueries()),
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

  public getMasterQuery(id: number): Observable<MasterQuery> {
    return this.http.get<MasterQuery>(`${environment.apiUrl}/${this.url}/${id}`)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.getMasterQuery(id)),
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

  public createMasterQuery(objJson: MasterQuery): Observable<MasterQuery> {
    return this.http.post<MasterQuery>(`${environment.apiUrl}/${this.url}`, objJson)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.createMasterQuery(objJson)),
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

  public updateMasterQuery(id: number, objJson: MasterQuery): Observable<MasterQuery> {
    return this.http.patch<MasterQuery>(`${environment.apiUrl}/${this.url}/${id}`, objJson)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.updateMasterQuery(id, objJson)),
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

  public deleteMasterQuery(id: number): Observable<MasterQuery> {
    return this.http.delete<MasterQuery>(`${environment.apiUrl}/${this.url}/${id}`)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.deleteMasterQuery(id)),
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
