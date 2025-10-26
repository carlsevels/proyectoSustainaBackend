// Initializes the `detallesEquipos` service on path `/detalles-equipos`
import { ServiceAddons } from '@feathersjs/feathers';
import { Application } from '../../declarations';
import { DetallesEquipos } from './detalles-equipos.class';
import createModel from '../../models/detalles-equipos.model';
import hooks from './detalles-equipos.hooks';

// Add this service to the service type index
declare module '../../declarations' {
  interface ServiceTypes {
    'detalles-equipos': DetallesEquipos & ServiceAddons<any>;
  }
}

export default function (app: Application): void {
  const options = {
    Model: createModel(app),
    paginate: app.get('paginate')
  };

  // Initialize our service with any options it requires
  app.use('/detalles-equipos', new DetallesEquipos(options, app));

  // Get our initialized service so that we can register hooks
  const service = app.service('detalles-equipos');

  service.hooks(hooks);
}
