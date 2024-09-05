import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';
import { AuthGuardService } from '../services';
import { SideNavOuterToolbarComponent, UnauthenticatedContentComponent } from '../components/layouts';
import { LoginFormComponent } from '../components/login/login-form/login-form.component';
import { FormResetComponent } from '../components/login/form-reset/form-reset.component';
import { CreateAccountFormComponent } from '../components/login/create-account-form/create-account-form.component';
import { ChangePasswordFormComponent } from '../components/login/change-password-form/change-password-form.component';
import { PatientFormComponent } from '../components/patientform/patientform.component';
import { ServiceRequestFormComponent } from '../components/servicerequestform/servicerequestform.component';

const routes: Routes = [
  {
    path: 'auth',
    component: UnauthenticatedContentComponent,
    children: [
      {
        path: 'login',
        component: LoginFormComponent,
      },
      {
        path: 'reset-password',
        component: FormResetComponent,
      },
      
      {
        path: 'create-account',
        component: CreateAccountFormComponent,
      },
      {
        path: 'change-password/:recoveryCode',
        component: ChangePasswordFormComponent,
      },
      {
        path: '**',
        redirectTo: 'login',
        pathMatch: 'full',
      },
    ]
  },
  {
    path: '',
    component: SideNavOuterToolbarComponent,
    children: [
      {
        path: 'patientform',
        component: PatientFormComponent,
        canActivate: [AuthGuardService],
      },
      {
        path: 'servicerequestform',
        component: ServiceRequestFormComponent,
        canActivate: [AuthGuardService],
      },
      {
        path: '**',
        redirectTo: 'patientform',
        pathMatch: 'full',
      },
    ]
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { useHash: false, }),
    BrowserModule,
  ],
  providers: [AuthGuardService],
  exports: [RouterModule],
  declarations: [],
})
export class CrudAppRoutingModule { }
