import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import {
  AuthService,
  ThemeService, UserService, ScreenService, AppInfoService
} from '../services';

import { CookieService } from 'ngx-cookie-service';
import { AuthInterceptor } from '../services/auth-interceptor.service';
import { DxPopupModule } from 'devextreme-angular';
import { NgIdleKeepaliveModule } from '@ng-idle/keepalive';
import { QueryMappingAppComponent } from './queryMappingApp.component';
import { QueryMappingAppRoutingModule } from './queryMappingApp-routing.module';


@NgModule({
  declarations: [
    QueryMappingAppComponent,
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    QueryMappingAppRoutingModule,
    DxPopupModule,
    NgIdleKeepaliveModule.forRoot()
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    },
    AuthService,
    ThemeService, UserService, ScreenService, AppInfoService,
    ScreenService,
    ThemeService, UserService,
    CookieService,
  ],

  bootstrap: [QueryMappingAppComponent]
})
export class QueryMappingAppModule { }
