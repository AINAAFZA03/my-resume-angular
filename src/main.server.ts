import { bootstrapApplication, BootstrapContext } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { provideRouter } from '@angular/router';

export default function bootstrapServer(context: BootstrapContext) {
  return bootstrapApplication(AppComponent, {
    providers: [ provideRouter(routes) ]
  }, context);
}
