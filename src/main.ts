import themes from 'devextreme/ui/themes';
import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { environment } from './environments/environment';
import { QueryMappingAppModule } from './queryMappingApp/main/queryMappingApp.module';

if (environment.production) {
  enableProdMode();
}

themes.initialized(() => {
  platformBrowserDynamic().bootstrapModule(QueryMappingAppModule)
    .catch((err) => console.error(err));

});

