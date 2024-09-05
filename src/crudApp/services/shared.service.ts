// shared.service.ts
import { Injectable, EventEmitter } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SharedService {
  backClicked = new EventEmitter<string>();

  emitBackClicked(backButtonLink: string) {
    this.backClicked.emit(backButtonLink);
  }
}