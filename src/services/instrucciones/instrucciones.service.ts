// Initializes the `instrucciones` service on path `/instrucciones`
import { ServiceAddons } from '@feathersjs/feathers';
import { Application } from '../../declarations';
import { Instrucciones } from './instrucciones.class';
import createModel from '../../models/instrucciones.model';
import hooks from './instrucciones.hooks';

// Add this service to the service type index
declare module '../../declarations' {
  interface ServiceTypes {
    'instrucciones': Instrucciones & ServiceAddons<any>;
  }
}

export default function (app: Application): void {
  const options = {
    Model: createModel(app),
    paginate: app.get('paginate')
  };

  // Initialize our service with any options it requires
  app.use('/instrucciones', new Instrucciones(options, app));

  // Get our initialized service so that we can register hooks
  const service = app.service('instrucciones');

  service.hooks(hooks);
}
