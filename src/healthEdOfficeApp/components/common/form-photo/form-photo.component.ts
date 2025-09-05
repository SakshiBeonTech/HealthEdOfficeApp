import { CommonModule } from '@angular/common';
import {
  Component, ElementRef, Input, NgModule, OnInit,
} from '@angular/core';
import { DxFileUploaderModule } from 'devextreme-angular/ui/file-uploader';

@Component({
  selector: 'form-photo',
  templateUrl: './form-photo.component.html',
  styleUrls: ['./form-photo.component.scss'],
})
export class FormPhotoComponent implements OnInit {
  @Input() panellink: string;
  @Input() panelimageType: string;
  @Input() editable = false;
  @Input() size = 200;

  imageUrl: string;

  hostRef = this.elRef.nativeElement;

  constructor(private elRef: ElementRef) { }

  ngOnInit() {
    //this.imageUrl = `url('data:image/${this.panelimageType};base64,${this.panellink}')`;
    this.imageUrl = `url('data:image/*;base64,${this.panellink}')`;
    }
}

@NgModule({
  imports: [
    DxFileUploaderModule,
    CommonModule
  ],
  declarations: [FormPhotoComponent],
  exports: [FormPhotoComponent],
})
export class FormPhotoModule { }
