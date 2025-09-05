import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, switchMap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

import { AuthService } from './auth.service';
import { Topic } from '../dto/topic';

@Injectable()
export class TopicService {
  private url = 'topics';

  constructor(private http: HttpClient, private authService: AuthService) {}

  public getTopics(): Observable<Topic[]> {
    return this.http.get<Topic[]>(`${environment.apiUrl}/${this.url}`).pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.getTopics()),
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

  public getTopic(id: number): Observable<Topic> {
    return this.http
      .get<Topic>(`${environment.apiUrl}/${this.url}/${id}`)
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            const token = this.authService.getToken();
            if (token && token !== 'undefined') {
              return this.authService.refreshToken().pipe(
                switchMap(() => this.getTopic(id)),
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

  public createTopic(objJson: Topic): Observable<Topic> {
    return this.http
      .post<Topic>(`${environment.apiUrl}/${this.url}`, objJson)
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            const token = this.authService.getToken();
            if (token && token !== 'undefined') {
              return this.authService.refreshToken().pipe(
                switchMap(() => this.createTopic(objJson)),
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

  public updateTopic(id: number, objJson: Topic): Observable<Topic> {
    return this.http
      .patch<Topic>(`${environment.apiUrl}/${this.url}/${id}`, objJson)
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            const token = this.authService.getToken();
            if (token && token !== 'undefined') {
              return this.authService.refreshToken().pipe(
                switchMap(() => this.updateTopic(id, objJson)),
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

  public deleteTopic(id: number): Observable<Topic> {
    return this.http
      .delete<Topic>(`${environment.apiUrl}/${this.url}/${id}`)
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            const token = this.authService.getToken();
            if (token && token !== 'undefined') {
              return this.authService.refreshToken().pipe(
                switchMap(() => this.deleteTopic(id)),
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
