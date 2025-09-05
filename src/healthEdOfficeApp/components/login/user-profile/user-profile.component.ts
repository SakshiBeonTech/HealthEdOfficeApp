import { Component, OnInit, NgModule, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  DxButtonModule,
  DxDataGridComponent,
  DxDataGridModule,
  DxFormModule,
  DxScrollViewModule,
  DxTabPanelModule,
  DxValidationGroupComponent,
  DxValidationGroupModule,
} from 'devextreme-angular';
import { DxButtonTypes } from 'devextreme-angular/ui/button';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { ChangePasswordPopupModule } from '../changepassword-popup/changepassword-popup.component';
import { FormTextboxModule } from '../../common/form-textbox/form-textbox.component';
import { FormSelectboxModule } from '../../common/form-selectbox/form-selectbox.component';
import { UploadPhotoModule } from '../../common/upload-photo/upload-photo.component';
import { User } from 'src/healthEdOfficeApp/dto/user';
import { UserService } from '../../../services/user.service';

@Component({

  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.scss'],
  providers: [],
})
export class UserProfileComponent implements OnInit {
  @ViewChild('validationGroup', { static: true }) validationGroup: DxValidationGroupComponent;

  isEditing = false;
  ischangepasswordPopupOpened=false;
   
  editImageValue: SafeUrl;
  userImage: File = null;

  userData: User;
  tempMiddleName:string='';
  tempFirstName:string='';
  tempLastName:string='';
  tempEmail:string='';
  tempRoleId: number=0;


  userId: number;
  checkId: string = localStorage.getItem('loggedId');

  constructor(private route: ActivatedRoute, private userService: UserService,
    private sanitizer: DomSanitizer) {
  }

  ngOnInit(): void {
    this.userData = new User();

    if (this.checkId) {
      this.userId = +this.checkId;
    }
    this.userService.getUser(this.userId ).subscribe((data) => {
      this.userData = data;
              this.tempFirstName=this.userData.firstName;
              this.tempLastName=this.userData.lastName;
              this.tempEmail=this.userData.email;
    });
  }

  onFileUploaded(file: File) {
    this.userImage = file;
  }
  handleCancelClick() {
    this.isEditing = false;
    this.userData.firstName=this.tempFirstName;
    this.userData.lastName=this.tempLastName;
    this.userData.email=this.tempEmail;
  }
  handleEditClick() {
    this.isEditing = true;
  }
  handleSaveClick({ validationGroup }: DxButtonTypes.ClickEvent) {
    if (this.checkValidation() == true) {
      if (!validationGroup.validate().isValid) return;
      this.isEditing = false;
      this.userData.isActive = true;
      console.log(this.userData.password);
        this.userService.getUserForEmail(this.userData.email ).subscribe((data) => {
          if (data && data.userId != this.userData.userId) {
            window.alert('User with this email already exists.');
          }
          else {
            this.userService.updateUser(this.userData.userId, this.userData ).subscribe(
              (response) => {
                window.alert('User saved successfully');
                this.isEditing = false;
              }
            );
          }
        });
    }
  }
  checkValidation(): boolean {
    let check = true;
    let errorMsg = '';
    if (!this.userData.firstName) {
      errorMsg = errorMsg + 'Please enter first name.\n';
      check = false;
    }
    if (!this.userData.lastName) {
      errorMsg = errorMsg + 'Please enter last name.\n';
      check = false;
    }
    if (!this.userData.email) {
      errorMsg = errorMsg + 'Please enter email.\n';
      check = false;
    }
    if (check == false) {
      window.alert(errorMsg);
    }
    return check;
  }
  changepassword() {
    this.ischangepasswordPopupOpened = true;
  };
}

@NgModule({
  imports: [
    DxButtonModule,
    DxTabPanelModule,
    DxScrollViewModule,
    DxDataGridModule,
    CommonModule,
    DxFormModule,
    DxValidationGroupModule,
    FormTextboxModule,
    FormSelectboxModule,
    UploadPhotoModule,
    ChangePasswordPopupModule 
  ],
  providers: [],
  exports: [],
  declarations: [UserProfileComponent],
})
export class UserProfileModule { }
