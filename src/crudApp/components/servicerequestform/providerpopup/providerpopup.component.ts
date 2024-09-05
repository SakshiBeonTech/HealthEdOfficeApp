import {
    Component,
    NgModule,
    Input,
    ViewChild, Output, EventEmitter, OnChanges, SimpleChanges,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
    DxPopupModule,
    DxDataGridModule,
    DxDataGridComponent
} from 'devextreme-angular';
import { DxDataGridTypes } from 'devextreme-angular/ui/data-grid';
import DataSource from 'devextreme/data/data_source';
import { ScreenService, getSizeQualifier } from 'src/crudApp/services';
import { ApplyPipeModule } from 'src/crudApp/pipes/apply.pipe';
import { ReferralTrackService } from 'src/crudApp/services/referralTrack.service';


@Component({
    selector: 'providerpopup',
    templateUrl: './providerpopup.component.html',
    styleUrls: ['./providerpopup.component.scss'],
})

export class ProviderPopupComponent implements OnChanges {
    @Output() popupClosed: EventEmitter<any> = new EventEmitter<any>();
    @ViewChild(DxDataGridComponent, { static: true }) dataGrid!: DxDataGridComponent;
    @Input() titleText = '';
    @Input() mainGroup = '';
    @Input() visible = false;
    @Output() save = new EventEmitter();
    @Input() wrapperAttr: Record<string, string> = {};
    @Output() visibleChange = new EventEmitter<boolean>();

     
    dataSource: any;

    getSizeQualifier = getSizeQualifier;
    constructor(protected screen: ScreenService, private referralTrackService : ReferralTrackService) {
    }
    ngOnChanges(changes: SimpleChanges): void {
        if (this.visible) {
            this.loadproviders();
        }
    }
    loadproviders() {
        this.dataSource = new DataSource<any[], string>({
            key: 'alternateId',
            load: () => new Promise((resolve, reject) => {
                    this.referralTrackService.getProviders().subscribe({
                        next: (data: any[]) => resolve(data),
                        error: ({ message }) => reject(message)
                    })
            }),
        });
    }

    close() {
        this.visible = false;
        this.visibleChange.emit(this.visible);
    }
    rowClick(e: DxDataGridTypes.RowClickEvent) {
        const { data } = e;
        this.popupClosed.emit(data);
        this.close();
    }
    getWrapperAttrs = (inputWrapperAttr :any) => {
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
    declarations: [ProviderPopupComponent],
    exports: [ProviderPopupComponent],
})
export class ProviderPopupModule { }
