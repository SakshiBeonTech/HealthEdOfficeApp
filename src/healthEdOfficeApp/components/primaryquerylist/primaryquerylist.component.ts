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
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PrimaryQueryDetailModule } from '../primaryquerydetail/primaryquerydetail.component';

@Component({
    selector: 'primaryquerylist',
    templateUrl: './primaryquerylist.component.html',
    styleUrls: ['./primaryquerylist.component.scss']
})
export class PrimaryQueryListComponent implements OnInit {
    @ViewChild(DxDataGridComponent, { static: true }) dataGrid: DxDataGridComponent;
    isAddPrimaryQueryPopupVisible = false;
    roleId: number;
    dataSource: any;
    checkRoleId: string = localStorage.getItem('userRoleId');

    isPopupVisible = false;
    qId: number = 0;
    selectedRow: any = {};

    constructor(private router: Router, private cdr: ChangeDetectorRef) { }

    ngOnInit(): void {
        this.loadData();
    }

    addPrimaryQuery() {
        this.isAddPrimaryQueryPopupVisible = true;
    };

    loadData() {
        // Static data
        this.dataSource = [
            { QId: 1, QueryName: 'Query 1', serviceRequestQId: 'SR001' },
            { QId: 2, QueryName: 'Query 2', serviceRequestQId: 'SR002' },
            { QId: 3, QueryName: 'Query 3', serviceRequestQId: 'SR003' },
            { QId: 4, QueryName: 'Query 4', serviceRequestQId: 'SR004' }
        ];
    }

    onPopupClosed() {
        //   this.loadRoles();
    }

    rowDoubleClick(e: DxDataGridTypes.RowDblClickEvent) {
        const { data } = e;
        this.qId = data.qId;
        this.router.navigate([`/primaryqueryedit/${this.qId}`]);
    }

    // onMasterQueryClosed() {
    //     this.mapId = 0;
    //     this.isPopupVisible = false;
    //     this.cdr.detectChanges();
    // }

}

@NgModule({
    imports: [
        DxButtonModule,
        DxDataGridModule,
        DxDropDownButtonModule,
        DxSelectBoxModule,
        DxTextBoxModule,
        PrimaryQueryDetailModule,
        CommonModule,
    ],
    providers: [],
    exports: [],
    declarations: [PrimaryQueryListComponent],
})
export class PrimaryQueryListModule { }
