import {
  Component, EventEmitter, Input, NgModule, Output, ViewChild,
} from '@angular/core';
import {
  DxCalendarModule,
  DxDropDownButtonModule,
  DxDropDownButtonComponent,
  DxDateBoxModule,
} from 'devextreme-angular';

import { DxCalendarTypes } from 'devextreme-angular/ui/calendar';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'form-datebox',
  templateUrl: './form-datebox.component.html',
  styleUrls: ['form-datebox.component.scss'],
})
export class FormDateboxComponent {
  @ViewChild(DxDropDownButtonComponent) dropDownButtonComponent: DxDropDownButtonComponent;

  @Input() isEditing = true;

  @Input() label = '';

  @Input() value: any= new Date();

  @Output() valueChange: EventEmitter<any> = new EventEmitter();

  onValueChanged(e){
    this.value = e.value;
    this.valueChange.emit(this.value);

    //this.dropDownButtonComponent.instance.close();
  };
}

@NgModule({
  imports: [
    DxCalendarModule,
    DxDropDownButtonModule,
    DxDateBoxModule,
    CommonModule,
  ],
  providers: [],
  exports: [FormDateboxComponent],
  declarations: [FormDateboxComponent],
})
export class FormDateboxModule { }