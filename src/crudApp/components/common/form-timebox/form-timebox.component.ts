import {
    Component, EventEmitter, Input, NgModule, Output, ViewChild,
  } from '@angular/core';
  import {
    DxDropDownButtonModule,
    DxDropDownButtonComponent,
    DxDateBoxModule,
  } from 'devextreme-angular';
  
  import { CommonModule } from '@angular/common';
  
  @Component({
    selector: 'form-timebox',
    templateUrl: './form-timebox.component.html',
    styleUrls: ['form-timebox.component.scss'],
  })
  export class FormTimeboxComponent {
    @ViewChild(DxDropDownButtonComponent) dropDownButtonComponent: DxDropDownButtonComponent;
  
    @Input() isEditing = false;
  
    @Input() label = '';
  
    @Input() value: any= new Date();
  
    @Output() valueChange: EventEmitter<any> = new EventEmitter();
  
  
    onValueChanged(e){
      this.value = e.value;
      this.valueChange.emit(this.value);
    };
  }
  
  @NgModule({
    imports: [
      DxDateBoxModule,
      CommonModule,
    ],
    providers: [],
    exports: [FormTimeboxComponent],
    declarations: [FormTimeboxComponent],
  })
  export class FormTimeboxModule { }