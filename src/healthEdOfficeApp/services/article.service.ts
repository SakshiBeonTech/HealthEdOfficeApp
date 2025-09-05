import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, switchMap, throwError } from 'rxjs';
import { environment } from 'src/environments/environment';

import { AuthService } from './auth.service';
import { Article } from '../dto/article';

@Injectable()
export class ArticleService {
  private url = 'articles';

  constructor(private http: HttpClient, private authService: AuthService) {}

  public getArticles(): Observable<Article[]> {
    return this.http.get<Article[]>(`${environment.apiUrl}/${this.url}`).pipe(
      catchError((error) => {
        if (error.status === 401) {
          const token = this.authService.getToken();
          if (token && token !== 'undefined') {
            return this.authService.refreshToken().pipe(
              switchMap(() => this.getArticles()),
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

  public getArticle(id: number): Observable<Article> {
    return this.http
      .get<Article>(`${environment.apiUrl}/${this.url}/${id}`)
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            const token = this.authService.getToken();
            if (token && token !== 'undefined') {
              return this.authService.refreshToken().pipe(
                switchMap(() => this.getArticle(id)),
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

  public createArticle(objJson: Article): Observable<Article> {
    return this.http
      .post<Article>(`${environment.apiUrl}/${this.url}`, objJson)
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            const token = this.authService.getToken();
            if (token && token !== 'undefined') {
              return this.authService.refreshToken().pipe(
                switchMap(() => this.createArticle(objJson)),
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

  public updateArticle(id: number, objJson: Article): Observable<Article> {
    return this.http
      .patch<Article>(`${environment.apiUrl}/${this.url}/${id}`, objJson)
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            const token = this.authService.getToken();
            if (token && token !== 'undefined') {
              return this.authService.refreshToken().pipe(
                switchMap(() => this.updateArticle(id, objJson)),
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

  public deleteArticle(id: number): Observable<Article> {
    return this.http
      .delete<Article>(`${environment.apiUrl}/${this.url}/${id}`)
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            const token = this.authService.getToken();
            if (token && token !== 'undefined') {
              return this.authService.refreshToken().pipe(
                switchMap(() => this.deleteArticle(id)),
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
