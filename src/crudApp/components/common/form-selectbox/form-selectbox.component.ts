import { Component, EventEmitter, Input, NgModule, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DxSelectBoxModule, DxValidatorModule } from 'devextreme-angular';
import { ValidationRule } from 'devextreme-angular/common';

@Component({
  selector: 'form-selectbox',
  template: `
    <dx-select-box
    [label]="label"
      [dataSource]="dataSource"
      [displayExpr]="displayExpr"
      [valueExpr]="valueExpr"
      [searchEnabled]="searchEnabled"
      stylingMode="filled"
      [value]="value"
      [readOnly]="!isEditing"
      [elementAttr]="{ class: 'form-editor' }"
      [inputAttr]="{ class: 'form-editor-input' }"
      (onValueChanged)="valueChanged($event)">
    </dx-select-box>
  `,
  styleUrls: ['./form-selectbox.component.scss'],
})
export class FormSelectboxComponent {
  @Input() isEditing = true;
  @Input() dataSource: any[];
  @Input() displayExpr: string;
  @Input() valueExpr: string;
  @Input() searchEnabled = false;
  @Input() label = '';
  @Input() value: any;
  @Output() valueChange = new EventEmitter<any>();

  valueChanged(e) {
    this.valueChange.emit(e.value);
  }
}

@NgModule({
  imports: [DxSelectBoxModule, DxValidatorModule, CommonModule],
  declarations: [FormSelectboxComponent],
  exports: [FormSelectboxComponent],
})
export class FormSelectboxModule {}
