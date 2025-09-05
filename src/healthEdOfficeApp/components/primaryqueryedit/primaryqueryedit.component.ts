import {
  Component,
  NgModule,
  Input,
  ViewChild, Output, EventEmitter,
} from '@angular/core';

import { CommonModule } from '@angular/common';
import {
  DxFormModule,
  DxValidationGroupComponent,
  DxButtonModule,
  DxPopupModule,
  DxDataGridModule,
} from 'devextreme-angular';

import { FormTextboxModule } from '../common/form-textbox/form-textbox.component';
import { FormSelectboxModule } from '../common/form-selectbox/form-selectbox.component';
import { ScreenService } from '../../services/screen.service';
import { AssociatedQueryDetailModule } from '../associatedquerydetail/associatedquerydetail.component';

@Component({
  selector: 'primaryqueryedit',
  templateUrl: './primaryqueryedit.component.html',
  styleUrls: ['./primaryqueryedit.component.scss'],
  providers: [],
})

export class PrimaryQueryEditComponent {
  @Output() popupClosed: EventEmitter<void> = new EventEmitter<void>();
  @ViewChild('validationGroup', { static: true }) validationGroup: DxValidationGroupComponent;
  @Input() width = 480;
  @Input() wrapperAttr: Record<string, string> = {};
  @Input() visible = false;
  @Output() visibleChange = new EventEmitter<boolean>();

  formData: any = {};
  userId: number;
  checkId: string = localStorage.getItem('loggedId');
  isAddassociatedQueryPopupVisible = false;

  constructor(protected screen: ScreenService
  ) {
  }
  ngOnInit(): void {

  }

  isValid() {
    return this.validationGroup.instance.validate().isValid;
  }

  onSaveClick() {
  }

  addAssociatedQuery() {
    this.isAddassociatedQueryPopupVisible = true;
  }


  close() {
    this.visible = false;
    this.visibleChange.emit(this.visible);
  }
  onPopupClosed() {
    //   this.loadRoles();
  }
  getWrapperAttrs = (inputWrapperAttr) => {
    return {
      ...inputWrapperAttr,
      class: `${inputWrapperAttr.class} insurance-popup`,
    };
  }

}

@NgModule({
  imports: [
    DxFormModule,
    DxButtonModule,
    DxPopupModule,
    FormTextboxModule,
    FormSelectboxModule,
    DxDataGridModule,
    DxButtonModule,
    AssociatedQueryDetailModule,
    CommonModule,
  ],
  declarations: [PrimaryQueryEditComponent],
  exports: [PrimaryQueryEditComponent],
})
export class PrimaryQueryEditModule { }
