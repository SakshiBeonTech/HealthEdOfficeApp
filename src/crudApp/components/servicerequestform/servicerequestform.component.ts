import { Component, NgModule } from '@angular/core';
import { DxButtonModule, DxFormModule, DxValidationGroupModule, DxValidatorModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common';
import { DxiItemModule, DxoColCountByScreenModule } from 'devextreme-angular/ui/nested';
import { environment } from 'src/environments/environment';
import { FormTextboxModule } from '../common/form-textbox/form-textbox.component';
import { FormCheckboxModule } from '../common/form-checkbox/form-checkbox.component';
import { FormDateboxModule } from '../common/form-datebox/form-datebox.component';
import { FormSelectboxModule } from '../common/form-selectbox/form-selectbox.component';
import { ProviderPopupModule } from './providerpopup/providerpopup.component';
import { UpdateHAPIResourceService } from 'src/crudApp/services/updateHAPIResources.service';
import { ProcedureLookupModule } from './procedure-lookup/procedure-lookup.component';
import { PatientLookupModule } from './patient-lookup/patient-lookup.component';


@Component({
  templateUrl: 'servicerequestform.component.html',
  styleUrls: ['./servicerequestform.component.scss']
})


export class ServiceRequestFormComponent {
  servicerequestintent: any[] = [];
  servicerequestpriority: any[] = [];
  servicerequestcatagory: any[] = [];

  isProviderPopupVisible = false;
  isProcedurelookupPopupVisible = false;
  isPatientPopupVisible = false;
  providerName: string = '';

  servicerequest = {
    alternateid: '',
    requestdate: null,
    authoredOn: new Date(),
    intent: '',
    priority: '',
    catagory: '',
    quantity: '',
    reason: '',
    patientalternateid: '',
    patientinstruction: '',
    requester: '',
    code: '',
  };
  codesets = {
    mainGroup: '',
    codesetGroup: '',
    codesetType: '',
    code: '',
    description: '',
  }

  constructor(private updateService: UpdateHAPIResourceService) { }

  ngOnInit() {
    this.servicerequestintent = [
      { text: 'proposal', value: 'proposal' }, { text: 'plan', value: 'plan' }, { text: 'directive', value: 'directive' }, { text: 'order', value: 'order' }, { text: 'original-order', value: 'original-order' },
      { text: 'reflex-order', value: 'reflex-order' }, { text: 'filler-order', value: 'filler-order' }, { text: 'instance-order', value: 'instance-order' }, { text: 'option', value: 'option' }
    ];

    this.servicerequestpriority = [
      { text: 'routine', value: 'routine' }, { text: 'urgent', value: 'urgent' }, { text: 'asap', value: 'asap' }, { text: 'stat', value: 'stat' }
    ];

    this.servicerequestcatagory = [
      { text: 'Laboratory procedure', value: 'Laboratory procedure' }, { text: 'Imaging', value: 'Imaging' }, { text: 'Counselling', value: 'Counselling' }, { text: 'Education', value: 'Education' },
      { text: 'Surgical procedure', value: 'Surgical procedure' }
    ];

  };


  private transformToFhirServiceRequest(servicerequest: any, codesets: any): any {
    return {
      resourceType: 'ServiceRequest',
      id: servicerequest.alternateid,
      identifier: [
        {
          use: 'official',
          value: servicerequest.alternateid,
        },
      ],
      status: 'active', // Example status, change as needed
      intent: servicerequest.intent,
      priority: servicerequest.priority,
      category: [
        {
          coding: [
            {
              system: 'http://example.org/fhir/CodeSystem/service-category', // Example system, change as needed
              code: servicerequest.catagory,
              display: servicerequest.catagory,
            },
          ],
        },
      ],
      quantity: {
        value: parseFloat(servicerequest.quantity),
        unit: 'units', // Example unit, change as needed
        system: 'http://unitsofmeasure.org',
        code: 'units',
      },
      reasonCode: [
        {
          coding: [
            {
              system: 'http://example.org/fhir/CodeSystem/reason-code', // Example system, change as needed
              code: servicerequest.reason,
              display: servicerequest.reason,
            },
          ],
        },
      ],
      subject: {
        reference: `Patient/${servicerequest.patientalternateid}`,
      },
      authoredOn: servicerequest.authoredOn,
      note: [
        {
          text: servicerequest.patientinstruction,
        },
      ],
      code: {
        coding: [
          {
            system: 'http://example.org/fhir/CodeSystem/service-code', // Example system, change as needed
            code: codesets.code,
            display: codesets.description,
          },
        ],
        text: codesets.description,
      },
      requester: {
        reference: `Practitioner/${servicerequest.requester}`
      },
    };
  }

  showPopupProvider() {
    this.isProviderPopupVisible = true;
  }
  showPopupCodeset() {
    this.isProcedurelookupPopupVisible = true;
  }

  onProviderPopupClosed(data: any) {
    this.servicerequest.requester = data.alternateId;
    this.providerName = data.providerName;
  }
  onProcedurePopupClosed(codeset: any) {
    this.codesets.codesetGroup = codeset.codesetGroup;
    this.codesets.mainGroup = codeset.mainGroup;
    this.codesets.code = codeset.code;
    this.codesets.codesetType = codeset.codesetType;
    this.codesets.description = codeset.description;

  }

  showPopupPatient() {
    this.isPatientPopupVisible = true;
  }

  onPatientPopupClosed(data: any) {
this.servicerequest.patientalternateid = data.id;
  }

  submitForm() {
    const fhirServiceRequest = this.transformToFhirServiceRequest(this.servicerequest, this.codesets);
    const resourceType = 'ServiceRequest';
    const resourceId = this.servicerequest.alternateid; 
    const hapiServerEndPoint = environment.hapiFHIRURL; 
    
    this.updateService.updateClientFhirResource(resourceType, resourceId, hapiServerEndPoint, fhirServiceRequest).subscribe(
      response => {
        alert('Service Request data submitted successfully');
      },
      error => {
        alert('An error occurred while submitting service request data: ' + error.message);
      }
    );
  }
}

@NgModule({
  imports: [
    DxValidatorModule,
    CommonModule,
    DxiItemModule,
    FormTextboxModule,
    FormCheckboxModule,
    FormDateboxModule,
    FormSelectboxModule,
    DxoColCountByScreenModule,
    DxFormModule,
    DxValidationGroupModule,
    DxButtonModule,
    ProviderPopupModule,
    ProcedureLookupModule,
    PatientLookupModule,
  ],
  declarations: [ServiceRequestFormComponent],
  exports: [ServiceRequestFormComponent],
})
export class ServiceRequestFormModule { }
