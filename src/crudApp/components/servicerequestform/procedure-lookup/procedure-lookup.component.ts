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
import { ReferralTrackService } from 'src/crudApp/services/referralTrack.service';
import { ApplyPipeModule } from 'src/crudApp/pipes/apply.pipe';

@Component({
  selector: 'procedure-lookup',
  templateUrl: './procedure-lookup.component.html',
  styleUrls: ['./procedure-lookup.component.scss'],
  providers: [],
})

export class ProcedureLookupComponent {
  @Output() popupClosed: EventEmitter<any> = new EventEmitter<any>();
  @ViewChild(DxDataGridComponent, { static: true }) dataGrid: DxDataGridComponent;
  @Input() titleText = '';
  @Input() visible = false;
  @Output() save = new EventEmitter();
  @Input() wrapperAttr: Record<string, string> = {};
  @Output() visibleChange = new EventEmitter<boolean>();

  codesetId: number;
   
  getSizeQualifier = getSizeQualifier;
  constructor(protected screen: ScreenService, private reftrackService: ReferralTrackService) {
  }

  dataSource = new DataSource<any[], string>({
    key: 'codesetId',
    load: () => new Promise((resolve, reject) => {
      this.reftrackService.getCodesetTypeForMainGroup("Procedures").subscribe({
        next: (data: any[]) => resolve(data),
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
      class: `${inputWrapperAttr.class} procedure-lookup`,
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
  declarations: [ProcedureLookupComponent],
  exports: [ProcedureLookupComponent],
})
export class ProcedureLookupModule { }
