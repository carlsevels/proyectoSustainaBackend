// Initializes the `direcciones` service on path `/direcciones`
import { ServiceAddons } from '@feathersjs/feathers';
import { Application } from '../../declarations';
import { Direcciones } from './direcciones.class';
import createModel from '../../models/direcciones.model';
import hooks from './direcciones.hooks';

// Add this service to the service type index
declare module '../../declarations' {
  interface ServiceTypes {
    'direcciones': Direcciones & ServiceAddons<any>;
  }
}

export default function (app: Application): void {
  const options = {
    Model: createModel(app),
    paginate: app.get('paginate')
  };

  // Initialize our service with any options it requires
  app.use('/direcciones', new Direcciones(options, app));

  // Get our initialized service so that we can register hooks
  const service = app.service('direcciones');

  service.hooks(hooks);
}
