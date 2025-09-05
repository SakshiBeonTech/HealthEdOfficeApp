import themes from 'devextreme/ui/themes';
import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { environment } from './environments/environment';
import { HealthEdOfficeAppModule } from './healthEdOfficeApp/main/healthEdOfficeApp.module';
if (environment.production) {
  enableProdMode();
}

themes.initialized(() => {
  platformBrowserDynamic().bootstrapModule(HealthEdOfficeAppModule)
    .catch((err) => console.error(err));

});

