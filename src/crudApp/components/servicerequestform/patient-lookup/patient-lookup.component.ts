import {
  Component,
  NgModule,
  Input,
  ViewChild, Output, EventEmitter,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  DxPopupModule,
  DxDataGridModule,
  DxDataGridComponent
} from 'devextreme-angular';
import { DxDataGridTypes } from 'devextreme-angular/ui/data-grid';
import DataSource from 'devextreme/data/data_source';

import { ScreenService,getSizeQualifier } from 'src/crudApp/services';
import { ApplyPipeModule } from 'src/crudApp/pipes/apply.pipe';
import { FHIRResourceService } from 'src/crudApp/services/fhirResource.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'patient-lookup',
  templateUrl: './patient-lookup.component.html',
  styleUrls: ['./patient-lookup.component.scss'],
  providers: [],
})

export class PatientLookupComponent {
  @Output() popupClosed: EventEmitter<any> = new EventEmitter<any>();
  @ViewChild(DxDataGridComponent, { static: true }) dataGrid: DxDataGridComponent;
  @Input() titleText = '';
  @Input() visible = false;
  @Output() save = new EventEmitter();
  @Input() wrapperAttr: Record<string, string> = {};
  @Output() visibleChange = new EventEmitter<boolean>();

  id: number;
   
  getSizeQualifier = getSizeQualifier;
  constructor(protected screen: ScreenService, private resourceService: FHIRResourceService) {
  }

  dataSource = new DataSource<any, string>({
    key: 'id',
    load: () => new Promise((resolve, reject) => {
      this.resourceService.getClientFhirResourcesByClientQueryURL(environment.patientQueryId, environment.patientQueryURL, false).subscribe({
        next: (data: any) => resolve(data),
        error: ({ message }) => reject(message)
      })
    }),
  });
  
  close() {
    this.visible = false;
    this.visibleChange.emit(this.visible);
  }
  rowClick(e: DxDataGridTypes.RowClickEvent) {
    const { data } = e;
    this.popupClosed.emit(data);
    this.close();
  }
  getWrapperAttrs = (inputWrapperAttr) => {
    return {
      ...inputWrapperAttr,
      class: `${inputWrapperAttr.class} patient-lookup`,
    };
  }
}
                    
@NgModule({
  imports: [
    ApplyPipeModule,
    DxPopupModule,
    CommonModule,
    DxDataGridModule,
  ],
  declarations: [PatientLookupComponent],
  exports: [PatientLookupComponent],
})
export class PatientLookupModule { }
