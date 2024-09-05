import { NgModule, Component, enableProdMode, Output,EventEmitter, Input } from '@angular/core';
import { BrowserModule, SafeUrl } from '@angular/platform-browser';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { DxFileUploaderModule, DxProgressBarModule } from 'devextreme-angular';

if (!/localhost/.test(document.location.host)) {
  enableProdMode();
}

@Component({
    selector: 'upload-photo',
  templateUrl: './upload-photo.component.html',
  styleUrls: ['./upload-photo.component.scss'],
})
export class UploadPhotoComponent {
  isDropZoneActive = false;

  @Input() imageSource: SafeUrl = '';

  @Input() textVisible = true;

  @Input() isEditing=true;

  progressVisible = false;

  progressValue = 0;
  @Output() fileUploaded: EventEmitter<File> = new EventEmitter<File>();

  constructor() {
    this.onDropZoneEnter = this.onDropZoneEnter.bind(this);
    this.onDropZoneLeave = this.onDropZoneLeave.bind(this);
    this.onUploaded = this.onUploaded.bind(this);
    this.onProgress = this.onProgress.bind(this);
    this.onUploadStarted = this.onUploadStarted.bind(this);
  }

  onDropZoneEnter(e) {
    const file = e.file;
    if (!file.type.startsWith('image/jpeg') && !file.type.startsWith('image/jpg') && !file.type.startsWith('image/png')) {
      //alert('File format not supported.');
      return; // Stop further processing
    }
    if (e.dropZoneElement.id === 'dropzone-external') { this.isDropZoneActive = true; }
  }

  onDropZoneLeave(e) {
    if (e.dropZoneElement.id === 'dropzone-external') { this.isDropZoneActive = false; }
  }

  onUploaded(e) {
    const file = e.file;
    if (!file.type.startsWith('image/jpeg') && !file.type.startsWith('image/jpg') && !file.type.startsWith('image/png')) {
      //alert('File format not supported.');
      return; // Stop further processing
    }
    const fileReader = new FileReader();
    fileReader.onload = () => {
      this.isDropZoneActive = false;
      this.imageSource = fileReader.result as string;
      this.fileUploaded.emit(file); // Emit the uploaded file
    };
    fileReader.readAsDataURL(file);
    this.textVisible = false;
    this.progressVisible = false;
    this.progressValue = 0;
  }

  onProgress(e) {
    const file = e.file;
    if (!file.type.startsWith('image/jpeg') && !file.type.startsWith('image/jpg') && !file.type.startsWith('image/png')) {
      //alert('File format not supported.');
      return; // Stop further processing
    }
    this.progressValue = e.bytesLoaded / e.bytesTotal * 100;
  }

  onUploadStarted(e) {
    const file = e.file;
    if (!file.type.startsWith('image/jpeg') && !file.type.startsWith('image/jpg') && !file.type.startsWith('image/png')) {
      alert('File format not supported.');
      return; // Stop further processing
    }
    this.imageSource = '';
    this.progressVisible = true;
  }
}

@NgModule({
  imports: [
    BrowserModule,
    DxFileUploaderModule,
    DxProgressBarModule,
  ],
  declarations: [UploadPhotoComponent],
  exports:[UploadPhotoComponent],
  bootstrap: [UploadPhotoComponent],
})
export class UploadPhotoModule { }

//platformBrowserDynamic().bootstrapModule(UploadPhotoModule);
