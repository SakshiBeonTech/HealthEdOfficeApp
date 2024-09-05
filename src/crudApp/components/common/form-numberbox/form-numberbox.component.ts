import {
    Component, EventEmitter, Input, NgModule, Output, ViewChild,
} from '@angular/core';
import {
    DxDropDownButtonModule,
    DxDropDownButtonComponent,
    DxDateBoxModule,
    DxNumberBoxModule,
} from 'devextreme-angular';

import { CommonModule } from '@angular/common';

@Component({
    selector: 'form-numberbox',
    templateUrl: './form-numberbox.component.html',
    styleUrls: ['form-numberbox.component.scss'],
})
export class FormNumberboxComponent {
    @ViewChild(DxDropDownButtonComponent) dropDownButtonComponent: DxDropDownButtonComponent;

    @Input() value: number =0;
    @Input() min: number;
    @Input() max: number;
    @Input() step: number = 1;
    @Input() showSpinButtons: boolean = true;
    @Input() inputAttr: any;
    @Input() label = '';

    @Output() valueChange: EventEmitter<number> = new EventEmitter();

    
    onValueChanged(e) {
        this.valueChange.emit(e.value);
      }
}

@NgModule({
    imports: [
        DxNumberBoxModule,
        CommonModule,
    ],
    providers: [],
    exports: [FormNumberboxComponent],
    declarations: [FormNumberboxComponent],
})
export class FormNumberboxModule { }