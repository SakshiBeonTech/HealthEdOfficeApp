import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, switchMap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';
import { AuthService } from './auth.service';
import { AssociatedQuery } from '../dto/associatedquery';

@Injectable()
export class AssociatedQueryService {
  private url = 'AssociatedQueries';

  constructor(private http: HttpClient, private authService: AuthService) {}

  public getAssociatedQueries(): Observable<AssociatedQuery[]> {
    return this.http.get<AssociatedQuery[]>(`${environment.apiUrl}/${this.url}`)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.getAssociatedQueries()),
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

  public getAssociatedQuery(id: number): Observable<AssociatedQuery> {
    return this.http.get<AssociatedQuery>(`${environment.apiUrl}/${this.url}/${id}`)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.getAssociatedQuery(id)),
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

  public createAssociatedQuery(objJson: AssociatedQuery): Observable<AssociatedQuery> {
    return this.http.post<AssociatedQuery>(`${environment.apiUrl}/${this.url}`, objJson)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.createAssociatedQuery(objJson)),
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

  public updateAssociatedQuery(id: number, objJson: AssociatedQuery): Observable<AssociatedQuery> {
    return this.http.patch<AssociatedQuery>(`${environment.apiUrl}/${this.url}/${id}`, objJson)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.updateAssociatedQuery(id, objJson)),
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

  public deleteAssociatedQuery(id: number): Observable<AssociatedQuery> {
    return this.http.delete<AssociatedQuery>(`${environment.apiUrl}/${this.url}/${id}`)
    .pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.deleteAssociatedQuery(id)),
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
