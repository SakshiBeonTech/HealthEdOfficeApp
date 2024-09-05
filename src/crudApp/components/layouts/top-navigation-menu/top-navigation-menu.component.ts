import { Component, NgModule, Output, Input, EventEmitter, ViewChild, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';

import * as events from 'devextreme/events';
import { DxMenuComponent, DxMenuModule, DxMenuTypes } from 'devextreme-angular/ui/menu';
import { DxCheckBoxModule } from 'devextreme-angular';
import { Router } from '@angular/router';
import { navigation } from 'src/crudApp/main/crudApp-navigation';

@Component({
  selector: 'top-navigation-menu',
  templateUrl: './top-navigation-menu.component.html',
  styleUrls: ['./top-navigation-menu.component.scss'],
})
export class TopNavigationMenuComponent implements AfterViewInit, OnDestroy {
  @ViewChild(DxMenuComponent, { static: true })
  menu!: DxMenuComponent;
  toggle: boolean = false;

  @Output()
  selectedItemChanged = new EventEmitter<DxMenuTypes.ItemClickEvent>();

  @Output()
  openMenu = new EventEmitter<any>();

  private _selectedItem!: String;
  @Input()
  set selectedItem(value: String) {
    this._selectedItem = value;
    if (!this.menu.instance) {
      return;
    }

    //this.menu.instance.selectItem(value);
  }

  private _items!: Record<string, unknown>[];
  get items() {
    if (!this._items) {
      this._items = navigation.map((item) => {
        if (item.path && !(/^\//.test(item.path))) {
          item.path = `/${item.path}`;
        }
        return { ...item, expanded: !this._compactMode }
      });
    }

    return this._items;
  }

  private _compactMode = false;
  @Input()
  get compactMode() {
    return this._compactMode;
  }
  set compactMode(val) {
    this._compactMode = val;

    if (!this.menu.instance) {
      return;
    }

    // if (val) {
    //   this.menu.instance.collapseAll();
    // } else {
    //   this.menu.instance.expandItem(this._selectedItem);
    // }
  }

  constructor(private elementRef: ElementRef, private router: Router) { }


  // onItemClick(event: DxMenuTypes.ItemClickEvent) {
  //   this.selectedItemChanged.emit(event);
  //   console.log(' has been clicked!', event);
  // }
  // onItemClick(e: any) {
  //   if (e.itemData.text) {
  //     console.log(e.itemData.text + ' has been clicked!');
  //   }
  //   else if (e.itemData.icon) {
  //     console.log(e.itemData.icon.charAt(0).toUpperCase() + e.itemData.icon.slice(1) + ' has been clicked!');
  //   }
  // }

  onItemClick(event: any) {
    const clickedItemId = event.itemData.id;
    switch (clickedItemId) {

      case 'dash-Out':
        this.router.navigate(['/outbound-dashboard']);
        break;
      case 'dash-In':
        this.router.navigate(['/inbound-dashboard']);
        break;

      case 'out-Draft':
        this.router.navigate(['/outboundreferral-list/1/0']);
        break;
      case 'out-Req':
        this.router.navigate(['/outboundreferral-list/2/0']);
        break;
      case 'out-Rec':
        this.router.navigate(['/outboundreferral-list/3/0']);
        break;
      case 'out-Acc':
        this.router.navigate(['/outboundreferral-list/4/0']);
        break;
      case 'out-Rej':
        this.router.navigate(['/outboundreferral-list/5/0']);
        break;
      case 'out-Pro':
        this.router.navigate(['/outboundreferral-list/8/0']);
        break;
      case 'out-OnHold':
        this.router.navigate(['/outboundreferral-list/9/0']);
        break;
      case 'out-inprgfailed':
        this.router.navigate(['/outboundreferral-list/10/0']);
        break;
      case 'out-Sus':
        this.router.navigate(['/outboundreferral-list/12/0']);
        break;
      case 'out-Cancel':
        this.router.navigate(['/outboundreferral-list/7/0']);
        break;
      case 'out-Complete':
        this.router.navigate(['/outboundreferral-list/11/0']);
        break;
      case 'out-Failed':
        this.router.navigate(['/outboundreferral-list/13/0']);
        break;
      case 'out-Unknown':
        this.router.navigate(['/outboundreferral-list/14/0']);
        break;
      case 'out-All':
        this.router.navigate(['/outboundreferral-list/0/0']);
        break;


      case 'in-Req':
        this.router.navigate(['/inboundreferral-list/2/0']);
        break;
      case 'in-Rec':
        this.router.navigate(['/inboundreferral-list/3/0']);
        break;
      case 'in-Acc':
        this.router.navigate(['/inboundreferral-list/4/0']);
        break;
      case 'in-Rej':
        this.router.navigate(['/inboundreferral-list/5/0']);
        break;
      case 'in-Prog':
        this.router.navigate(['/inboundreferral-list/8/0']);
        break;
      case 'in-OnHold':
        this.router.navigate(['/inboundreferral-list/9/0']);
        break;
      case 'in-InProgFailed':
        this.router.navigate(['/inboundreferral-list/10/0']);
        break;
      case 'in-Sus':
        this.router.navigate(['/inboundreferral-list/12/0']);
        break;
      case 'in-Cancel':
        this.router.navigate(['/inboundreferral-list/7/0']);
        break;
      case 'in-Complete':
        this.router.navigate(['/inboundreferral-list/11/0']);
        break;
      case 'in-Failed':
        this.router.navigate(['/inboundreferral-list/13/0']);
        break;
      case 'in-All':
        this.router.navigate(['/inboundreferral-list/0/0']);
        break;

      case 'pat-All':
        this.router.navigate(['/patient-list/0']);
        break;
      default:
        break;
    }
  }
  
  onValueChanged(e: any) {
    this.toggle = e.value;
  }
  ngAfterViewInit() {
    events.on(this.elementRef.nativeElement, 'dxclick', (e: Event) => {
      this.openMenu.next(e);
    });
  }

  ngOnDestroy() {
    events.off(this.elementRef.nativeElement, 'dxclick');
  }



}

@NgModule({
  imports: [DxMenuModule],
  declarations: [TopNavigationMenuComponent],
  exports: [TopNavigationMenuComponent]
})
export class TopNavigationMenuModule { }