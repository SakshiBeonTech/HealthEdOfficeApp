import { CommonModule } from '@angular/common';
import { Component, NgModule, OnInit, OnDestroy, Input, Output, EventEmitter } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ValidationCallbackData } from 'devextreme-angular/common';
import { DxFormModule } from 'devextreme-angular/ui/form';
import { DxLoadIndicatorModule } from 'devextreme-angular/ui/load-indicator';

import { Subscription } from 'rxjs';
import { DxPopupModule } from 'devextreme-angular';
import notify from 'devextreme/ui/notify';
import { UserService } from '../../../services/user.service';

@Component({
  selector: 'changepassword-popup',
  templateUrl: './changepassword-popup.component.html',
  styleUrls: ['./changepassword-popup.component.scss'],
  providers: [],
})

export class ChangePasswordPopupComponent implements OnInit, OnDestroy {
  @Input() visible=false;
  @Output() visibleChange = new EventEmitter<boolean>();
  loading = false;

  formData: any = {};
  recoveryCode = '';

  paramMapSubscription: Subscription;

  userId: number;
  checkId: string = localStorage.getItem('loggedId');

  constructor(private userService: UserService, private router: Router) { }

  ngOnInit() {
    if (this.checkId) {
      this.userId = +this.checkId;
    }
  }

  async onSubmit(e: Event) {
    e.preventDefault();
    const { password } = this.formData;
    this.loading = true;
  
    try {
      const result = await this.userService.updatepassword(this.userId, password).toPromise();
      console.log('Update successful', result);
      this.router.navigate(['/auth/login']);
    } catch (error) {
      console.error('Error updating password', error);
      notify(`Update failed: ${error.message || 'Unknown error'}`, 'error', 2000);
    } finally {
      this.loading = false;
    }
  }
  

  confirmPassword = (e: ValidationCallbackData) => e.value === this.formData.password;

  ngOnDestroy(): void {
    //this.paramMapSubscription.unsubscribe();
  }
  close() {
    this.visible = false;
    this.visibleChange.emit(this.visible);
  }
}
@NgModule({
  imports: [
    CommonModule,
    RouterModule,
    DxFormModule,
    DxPopupModule,
    DxLoadIndicatorModule,
  ],
  declarations: [ChangePasswordPopupComponent],
  exports: [ChangePasswordPopupComponent],
})
export class ChangePasswordPopupModule { }
