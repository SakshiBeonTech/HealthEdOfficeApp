import {
    Component, ViewChild, NgModule, OnInit,
    ChangeDetectorRef,
} from '@angular/core';
import {
    DxButtonModule,
    DxDataGridModule,
    DxDataGridComponent,
    DxDropDownButtonModule,
    DxSelectBoxModule,
    DxTextBoxModule,
} from 'devextreme-angular';
import { DxDataGridTypes } from 'devextreme-angular/ui/data-grid';
import DataSource from 'devextreme/data/data_source';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MasterQueryDetailModule } from '../masterquerydetail/masterquerydetail.component';

@Component({
    selector: 'masterquerylist',
    templateUrl: './masterquerylist.component.html',
    styleUrls: ['./masterquerylist.component.scss']
})
export class MasterQueryListComponent implements OnInit {
    @ViewChild(DxDataGridComponent, { static: true }) dataGrid: DxDataGridComponent;
    isAddMasterQueryPopupVisible = false;
    roleId: number;
    dataSource: any;
    checkRoleId: string = localStorage.getItem('userRoleId');

    isPopupVisible = false;
    mapId: number = 0;
    selectedRow: any = {};

    constructor(private router: Router, private cdr: ChangeDetectorRef) { }

    ngOnInit(): void {
        this.loadData();
    }

    addMasterQuery() {
        this.isAddMasterQueryPopupVisible = true;
    };
    loadData() {
        // Static data
        this.dataSource = [
            { mapId: 1, QueryName: 'Query 1', serviceRequestId: 'SR001', patientQId: 'PQ001', coverageQId: 'CQ001' },
            { mapId: 2, QueryName: 'Query 2', serviceRequestId: 'SR002', patientQId: 'PQ002', coverageQId: 'CQ002' },
            { mapId: 3, QueryName: 'Query 3', serviceRequestId: 'SR003', patientQId: 'PQ003', coverageQId: 'CQ003' },
            { mapId: 4, QueryName: 'Query 4', serviceRequestId: 'SR004', patientQId: 'PQ004', coverageQId: 'CQ004' }
        ];
    }

    onPopupClosed() {
        //   this.loadRoles();
    }

    onRowDblClick(e: DxDataGridTypes.RowDblClickEvent) {
        const { data } = e;
        this.mapId = data.mapId;
        this.isPopupVisible = true;
        this.cdr.detectChanges();
    }
    

    onMasterQueryClosed() {
        this.mapId = 0;
        this.isPopupVisible = false;
        this.cdr.detectChanges();
    }


}

@NgModule({
    imports: [
        DxButtonModule,
        DxDataGridModule,
        DxDropDownButtonModule,
        DxSelectBoxModule,
        DxTextBoxModule,
        MasterQueryDetailModule,
        CommonModule,


    ],
    providers: [],
    exports: [],
    declarations: [MasterQueryListComponent],
})
export class MasterQueryListModule { }
