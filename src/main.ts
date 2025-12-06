import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
import { provideHttpClient } from '@angular/common/http';
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
import { environment } from './environments/environment';

/* ⬇️ ICONOS ⬇️ */
import { addIcons } from 'ionicons';
import { trashOutline, closeOutline,homeOutline, gridOutline, listOutline, personOutline, iceCreamOutline, cafeOutline, pizzaOutline, createOutline, logOutOutline, lockClosedOutline } from 'ionicons/icons';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

/* ⬇️ REGISTRO DE ICONOS ⬇️ */
addIcons({
  'trash-outline': trashOutline,
  'close-outline': closeOutline,
  'home-outline': homeOutline,
  'grid-outline': gridOutline,
  'list-outline': listOutline,
  'person-outline': personOutline,
  'ice-cream-outline': iceCreamOutline,
  'cafe-outline':cafeOutline,
  'pizza-outline':pizzaOutline,
  'create-outline':createOutline,
  'log-out-outline':logOutOutline,
  'lock-closed-outline':lockClosedOutline
});

/* ⬇️ INICIALIZAR FIREBASE ⬇️ */
const firebaseApp = initializeApp(environment.firebase);
const analytics = getAnalytics(firebaseApp);

/* ⬇️ ARRANQUE DE LA APP ⬇️ */
bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    provideHttpClient(),
  ],
});
