import { Component, NgModule, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BrowserModule } from '@angular/platform-browser';
import { DxCheckBoxModule } from 'devextreme-angular';

@Component({
  selector: 'form-checkbox',
  templateUrl: './form-checkbox.component.html',
  styleUrls: ['./form-checkbox.component.scss'],
})
export class FormCheckboxComponent {
  @Input() isChecked: boolean = false;
  @Input() isEditable: boolean = true;
  @Input() label: string = 'Checkbox Label';
  @Output() isCheckedChange = new EventEmitter<boolean>();
  isCheckedValue: boolean = false;
  isEditableValue: boolean = true;
  //@Input() value: boolean = false;

  onCheckBoxValueChanged(event: any) {
    this.isChecked = event.value;
    this.isCheckedChange.emit(this.isChecked);

  }
}
@NgModule({
  imports: [
    DxCheckBoxModule,
    BrowserModule,
    CommonModule,
  ],
  providers: [],
  exports: [FormCheckboxComponent],
  declarations: [FormCheckboxComponent],
})
export class FormCheckboxModule { }