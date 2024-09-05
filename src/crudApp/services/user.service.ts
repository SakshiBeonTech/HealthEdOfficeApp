import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';
import { environment } from 'src/environments/environment';
import { User } from '../dto/user';

@Injectable()
export class UserService {
  private url = 'Users';

  constructor(private http: HttpClient) { }

  public getUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${environment.apiUrl}/${this.url}`);
  }

  public getUser(id: number): Observable<User> {
    return this.http.get<User>(`${environment.apiUrl}/${this.url}/getUserById/${id}`);
  }

  public getUserForEmail(email: string): Observable<User> {
    return this.http.get<User>(`${environment.apiUrl}/${this.url}/${email}`);
  }

  public createUser(objJson: User): Observable<User> {
    return this.http.post<User>(`${environment.apiUrl}/${this.url}`, objJson)
    .pipe(
      catchError(() => of(null)));
  }

  public updateUser(id: number, objJson: User): Observable<User> {
    return this.http.patch<User>(`${environment.apiUrl}/${this.url}/${id}`, objJson)
    .pipe(
      catchError(() => of(null)));
  }
  public updatepassword(userId: number, password:string): Observable<User> {
    return this.http.patch<User>(`${environment.apiUrl}/${this.url}/updatepassword/${userId}/${password}`,{});
  }
  
  public deleteUser(id: number): Observable<User> {
    return this.http.delete<User>(`${environment.apiUrl}/${this.url}/${id}`);
  }

  public generateRandomString(length: number): string {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
  }
}
