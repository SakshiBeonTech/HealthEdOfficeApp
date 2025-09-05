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
import { ScreenService } from 'src/queryMappingApp/services';
import { FhirProfileService } from 'src/queryMappingApp/services/fhirprofile.service';
import { HttpClient } from '@angular/common/http';


@Component({
  selector: 'fhirprofile',
  templateUrl: './fhirprofile.component.html',
  styleUrls: ['./fhirprofile.component.scss'],
  providers: [],
})
export class FhirProfileComponent {
  @Output() popupClosed: EventEmitter<void> = new EventEmitter<void>();
  @ViewChild('validationGroup', { static: true }) validationGroup: DxValidationGroupComponent;
  @Input() width = 480;
  @Input() wrapperAttr: Record<string, string> = {};
  @Input() visible = false;
  @Output() visibleChange = new EventEmitter<boolean>();

  formData: any = {};
  userId: number;
  checkId: string = localStorage.getItem('loggedId');


  constructor(
    protected screen: ScreenService,
    private fhirService: FhirProfileService, private http: HttpClient // FhirService ko inject karna
  ) { }

  ngOnInit(): void { }

  getWrapperAttrs = (inputWrapperAttr) => {
    return {
      ...inputWrapperAttr,
      class: `${inputWrapperAttr.class} insurance-popup`,
    };
  }

  // Validate Patient Data
  validatePatientData(patient: any) {
    this.fhirService.validatePatient(patient).subscribe(
      (response) => {
        console.log("Validation Response:", response);
        // Yahan aap validation response ke basis par kuch action le sakte hain
      },
      (error) => {
        console.error("Error validating patient:", error);
      }
    );
  }
}
@NgModule({
  imports: [
    DxFormModule,
    DxButtonModule,
    DxPopupModule,
    FormTextboxModule,
    FormSelectboxModule,
    CommonModule,
  ],
  declarations: [FhirProfileComponent],
  exports: [FhirProfileComponent],
})
export class FhirProfileModule { }