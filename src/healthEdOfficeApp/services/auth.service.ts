import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Observable, Subscription, catchError, map, of } from 'rxjs';
import { User } from '../dto/user';
import { UserService } from './user.service';
import { environment } from 'src/environments/environment';
import { AuthSignup } from '../dto/authsignup';
import { IUser } from 'src/global/global.interface';

const defaultPath = '/';
export const defaultUser: IUser = {
  id: null,
  roleId: null,
  email: null,
  name: null,
  avatarUrl: null,
};

@Injectable()
export class AuthService {
  private _user: IUser;
  private _token: string;
  private _newUser: User;
  signup: AuthSignup;

  get loggedIn(): boolean {
    return !!this._user && !!this._token;
  }

  private _lastAuthenticatedPath: string = defaultPath;

  set lastAuthenticatedPath(value: string) {
    this._lastAuthenticatedPath = value;
  }
  emailSubscription: Subscription;
  constructor(private router: Router, private http: HttpClient, 
    private usersvc: UserService) {
    const userDataString = localStorage.getItem('userData');
    if (userDataString && userDataString !== 'undefined') {
      this._user = JSON.parse(userDataString);
    }
  }

  async logIn(email: string, password: string) {
    try {
      const response = await this.http.post<any>(`${environment.apiUrl}/auth/signin`, { email, password }).toPromise();
      if (response && response.access_token) {
        // Successfully logged in, store the token and user data as needed
        this._token = response.access_token;
        this.usersvc.getUserForEmail(email).subscribe(
          (responseUser) => {
            responseUser.tempToken = this._token;

            this.usersvc.updateUser(responseUser.userId, responseUser).subscribe(
              (responseT) => { 
                this._user = {
                  id: responseUser.userId,
                  email: '',
                  name: responseUser.firstName + ' ' + responseUser.lastName,
                  avatarUrl: '',
                };
                localStorage.setItem('checkLaunch', 'LaunchDirect');
                localStorage.setItem('userData', JSON.stringify(this._user));
                localStorage.setItem('loggedId', this._user.id.toString());
                this.router.navigate([this._lastAuthenticatedPath]);
              });
          },
          (error) => {
            console.error('Error while fetching User:', error);
          }
        );
        return {
          isOk: true,
          data: this._user,
          token: this._token,
        };
      } else {
        return {
          isOk: false,
          message: "Either email or password is incorrect, please check",
        };
      }
    } catch (error) {
      console.error('Error during login:', error);
      return {
        isOk: false,
        message: "Either email or password is incorrect, please check",
      };
    }
  }

  getToken(): string {
    if(this._token){
      return this._token;
    }
    else{
      this._token = localStorage.getItem('userToken');
      return this._token;
    }
  }
  checkToken(): Observable<any> {
    if (!this._token || this._token == 'undefined') {
      if (this._user && this._user.id) {
        const url = `${environment.apiUrl}/auth/getTokenForUserIdAndSecertCode/${this._user.id}/N9tekDS@1708RefTr@ck`;
        return this.http.get<any>(url).pipe(
          map((tempToken) => {
            if (tempToken) {
              this._token = tempToken.tempToken;
              return this._token;
            } else {
              this.logOut();
              throw new Error('Temp token not found');
            }
          }),
          catchError((error) => {
            console.error('Error fetching tempToken:', error);
            if (error.error instanceof ErrorEvent) {
              console.error('Client-side error:', error.error.message);
            } else {
              console.error('Server-side error:', error.status, error.error);
            }
            this.logOut();
            throw error;
          })
        );
      } else {
        this.logOut();
        throw new Error('User ID not available');
      }
    } else {
      return of(this._token);
    }
  }
  
  refreshToken(){
      if (this._token) {
        const url = `${environment.apiUrl}/auth/refreshToken/${this._token}`;
        return this.http.get<any>(url).pipe(
          map((tempToken) => {
            if (tempToken) {
              this._token = tempToken.access_token;
              this.usersvc.getUser(this._user.id).subscribe(
                (responseUser) => {
                  responseUser.tempToken = this._token;
                  this.usersvc.updateUser(responseUser.userId, responseUser).subscribe(
                    (responseT) => { });
                  });
            } else {
              throw new Error('Temp token not found');
            }
          }),
          catchError((error) => {
            console.error('Error fetching tempToken:', error);
            if (error.error instanceof ErrorEvent) {
              console.error('Client-side error:', error.error.message);
            } else {
              console.error('Server-side error:', error.status, error.error);
            }
            throw error;
          })
        );
      } 
  }

  async getUser() {
    try {
      return {
        isOk: true,
        data: this._user,
      };
    } catch {
      return {
        isOk: false,
        data: null,
      };
    }
  }

  async createAccount(info: any) {
    try {
      const signupData = {
        firstName: info.firstname,
        lastName: info.lastname,
        organizationId: info.organizationId,
        email: info.email,
        password: info.password,
      };

      const response = await this.http.post<any>(
        `${environment.apiUrl}/auth/signup`,
        signupData
      ).toPromise();

      this.router.navigate(['/auth/create-account']);
      return {
        isOk: true,
        message: 'Account created successfully, please check your email for verification',
      };
    } catch (error) {
      console.error('Error during account creation:', error);
      return {
        isOk: false,
        message: 'Failed to create account',
        error,
      };
    }
  }

  async changePassword(email: string, recoveryCode: string) {
    try {
      // Send request

      return {
        isOk: true,
      };
    } catch {
      return {
        isOk: false,
        message: 'Failed to change password',
      };
    }
  }

  async resetPassword(email: string) {
    try {
      // Send request
      this.usersvc.getUserForEmail(email).subscribe(
        (response) => {
          this._newUser = response;
        },
        (error) => {
          // Handle any errors
          console.error('Error while fetching user:', error);
          return {
            isOk: false,
          };
        }
      );
      return {

        isOk: true,
      };
    } catch {
      console.log('inside reset button exception');
      return {
        isOk: false,
        message: 'Failed to reset password',
      };
    }
  }

  async logOut() {
    this._token = null;
    localStorage.setItem('userData', null);
    localStorage.setItem('loggedId', null);
    localStorage.clear();
    this.router.navigate(['/auth/login']);
  }
}

@Injectable()
export class AuthGuardService implements CanActivate {
  constructor(private router: Router, private authService: AuthService) { }

  canActivate(route: ActivatedRouteSnapshot): Observable<boolean> {
    const isAuthForm = [
      'login',
      'launch',
      'ready',
      'reset-password',
      'create-account',
      'change-password/:recoveryCode',
    ].includes(route.routeConfig?.path || defaultPath);

    return this.authService.checkToken().pipe(
      map((response) => {
        if (this.authService.loggedIn) {
          this.authService.lastAuthenticatedPath = route.routeConfig?.path || defaultPath;
          return true;
        } else {
          this.authService.logOut();
          return false;
        }
      }),
      catchError((error) => {
        // Handle the error here if needed
        console.error('Error checking token:', error);
        this.authService.logOut();
        return of(false);
      })
    );
  }
}