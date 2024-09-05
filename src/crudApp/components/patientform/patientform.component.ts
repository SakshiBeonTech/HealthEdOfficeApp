import { Component, CUSTOM_ELEMENTS_SCHEMA, Input, NgModule } from '@angular/core';
import { DxButtonModule, DxFormModule, DxValidationGroupModule, DxValidatorModule } from 'devextreme-angular';
import { CommonModule } from '@angular/common';
import { DxiItemModule, DxoColCountByScreenModule } from 'devextreme-angular/ui/nested';
import { UpdateHAPIResourceService } from 'src/crudApp/services/updateHAPIResources.service';
import { FormTextboxModule } from '../common/form-textbox/form-textbox.component';
import { FormCheckboxModule } from '../common/form-checkbox/form-checkbox.component';
import { FormDateboxModule } from '../common/form-datebox/form-datebox.component';
import { FormSelectboxModule } from '../common/form-selectbox/form-selectbox.component';
import { environment } from 'src/environments/environment';


@Component({
  templateUrl: 'patientform.component.html',
  styleUrls: ['./patientform.component.scss']
})


export class PatientFormComponent {
  isEditing = true;
  patientgenders: any[] = [];
  patientmaritialstatus: any[] = [];
  patientishispanic: any[] = [];
  patientisdeseased: any[] = [];

  isPatientPopupVisible = false;


  patient = {
    alternateid: '',
    organization: '',
    firstName: '',
    middlename: '',
    lastName: '',
    birthDate: new Date(),
    genders: '',
    maritialstatus: '',
    address: '',
    city: '',
    state: '',
    zipcode: '',
    email: '',
    homephone: '',
    officephone: '',
    mobilephone: '',
    race: '',
    religion: '',
    citizenship: '',
    ssn: '',
    ishispanic: '',
    isdeseased: '',
    deathdate: new Date(),
  };

  constructor(private updateService: UpdateHAPIResourceService) { }

  ngOnInit() {
    this.patient.deathdate = null;
    this.patientgenders = [
      { text: 'Male', value: 'Male' }, { text: 'Female', value: 'Female' }, { text: 'Other', value: 'Other' }, { text: 'Unknown', value: 'Unknown' }
    ];

    this.patientmaritialstatus = [
      { text: 'Annulled', value: 'Annulled' }, { text: 'Divorced', value: 'Divorced' }, { text: 'Interlocutory', value: 'Interlocutory' }, { text: 'Legally Separated', value: 'Legally Separated' },
      { text: 'Married', value: 'Married' }, { text: 'Polygamous', value: 'Polygamous' }, { text: 'Never Married', value: 'Never Married' }, { text: 'Domestic partner', value: 'Domestic partner' },
      { text: 'unmarried', value: 'unmarried' }, { text: 'Widowed', value: 'Widowed' }, { text: 'unknown', value: 'unknown' }
    ];

    this.patientishispanic = [
      { text: 'Yes', value: 'Yes' }, { text: 'No', value: 'No' }
    ];

    this.patientisdeseased = [
      { text: 'Yes', value: 'Yes' }, { text: 'No', value: 'No' }
    ];
  };


  private transformToFhirPatient(patient: any): any {
    return {
      resourceType: 'Patient',
      id: patient.alternateid,
      identifier: [
        {
          use: 'usual',
          value: patient.alternateid
        }
      ],
      name: [
        {
          use: 'official',
          family: patient.lastName,
          given: [patient.firstName, patient.middlename],
          text: `${patient.firstName} ${patient.middlename} ${patient.lastName}`.trim()
        }
      ],
      birthDate: patient.birthDate,
      gender: patient.genders.toLowerCase(),
      maritalStatus: {
        text: patient.maritialstatus
      },
      address: [
        {
          line: [patient.address],
          city: patient.city,
          state: patient.state,
          postalCode: patient.zipcode
        }
      ],
      telecom: [
        {
          system: 'email',
          value: patient.email
        },
        {
          system: 'phone',
          use: 'home',
          value: patient.homephone
        },
        {
          system: 'phone',
          use: 'work',
          value: patient.officephone
        },
        {
          system: 'phone',
          use: 'mobile',
          value: patient.mobilephone
        }
      ],
      extension: [
        {
          url: 'http://hl7.org/fhir/StructureDefinition/patient-race',
          valueString: patient.race
        },
        {
          url: 'http://hl7.org/fhir/StructureDefinition/patient-religion',
          valueString: patient.religion
        },
        {
          url: 'http://hl7.org/fhir/StructureDefinition/patient-citizenship',
          valueString: patient.citizenship
        },
        {
          url: 'http://hl7.org/fhir/StructureDefinition/patient-hispanic',
          valueString: patient.ishispanic
        },
        {
          url: 'http://hl7.org/fhir/StructureDefinition/patient-deceased',
          valueString: patient.isdeseased
        },
        {
          url: 'http://hl7.org/fhir/StructureDefinition/patient-deathDate',
          valueDate: patient.deathdate
        }
      ]
    };
  }


  submitForm() {
    const fhirPatient = this.transformToFhirPatient(this.patient);
    const resourceType = 'Patient';
    const resourceId = this.patient.alternateid; 
    const hapiServerEndPoint = environment.hapiFHIRURL; 

    this.updateService.updateClientFhirResource(resourceType, resourceId, hapiServerEndPoint, fhirPatient).subscribe(
      response => {
        alert('Patient data submitted successfully');
      },
      error => {
        alert('An error occurred while submitting patient data: ' + error.message);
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
    DxButtonModule
  ],
  declarations: [PatientFormComponent],
  exports: [PatientFormComponent],
})
export class PatientFormModule { }
