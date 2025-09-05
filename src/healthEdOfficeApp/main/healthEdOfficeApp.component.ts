import { Component, HostBinding, HostListener, OnDestroy, } from '@angular/core';
import { AppInfoService, AuthService, ScreenService, ThemeService } from '../services';
import { Idle, DEFAULT_INTERRUPTSOURCES } from '@ng-idle/core';
import { Keepalive } from '@ng-idle/keepalive';

@Component({
  selector: 'app-root',
  templateUrl: './healthEdOfficeApp.component.html',
  styleUrls: ['./healthEdOfficeApp.component.scss'],

})
export class HealthEdOfficeAppComponent implements OnDestroy {
  @HostBinding('class') get getClass() {
    return Object.keys(this.screen.sizes).filter((cl) => this.screen.sizes[cl]).join(' ');
  }
  name = 'Angular';

  idleState = 'Not started.';
  timedOut = false;
  popupvisible = false;
  lastPing?: Date = null;

  constructor(private authService: AuthService,
    private themeService: ThemeService,
    private screen: ScreenService,
    public appInfo: AppInfoService,
    private idle: Idle, private keepalive: Keepalive
  ) {
    themeService.setAppTheme();
    idle.setIdle(3600);
    idle.setTimeout(10);
    idle.setInterrupts(DEFAULT_INTERRUPTSOURCES);

    idle.onIdleEnd.subscribe(() => (this.idleState = ''));
    idle.onTimeout.subscribe(() => {
      this.idleState = '';
      this.timedOut = true;
      this.popupvisible = false;
      this.reset();
      authService.logOut();
    });
    idle.onIdleStart.subscribe(() => (this.idleState = ""));
    idle.onTimeoutWarning.subscribe((countdown) => {
      if (!authService.lastAuthenticatedPath ) {

      }
      else if(authService.lastAuthenticatedPath.includes('login')){}
      else {
        this.idleState = 'Your session will expire in ' + countdown + ' seconds!';
        this.popupvisible = true;
      }
    });
    this.reset();
  }
  reset() {
    this.popupvisible = false;
    this.idle.watch();
    this.idleState = 'Started.';
    this.timedOut = false;
  }
  ngOnDestroy(): void {
    this.screen.breakpointSubscription.unsubscribe();
  }
}
