// Initializes the `datosPersonales` service on path `/datos-personales`
import { ServiceAddons } from '@feathersjs/feathers';
import { Application } from '../../declarations';
import { DatosPersonales } from './datos-personales.class';
import createModel from '../../models/datos-personales.model';
import hooks from './datos-personales.hooks';

// Add this service to the service type index
declare module '../../declarations' {
  interface ServiceTypes {
    'datos-personales': DatosPersonales & ServiceAddons<any>;
  }
}

export default function (app: Application): void {
  const options = {
    Model: createModel(app),
    paginate: app.get('paginate')
  };

  // Initialize our service with any options it requires
  app.use('/datos-personales', new DatosPersonales(options, app));

  // Get our initialized service so that we can register hooks
  const service = app.service('datos-personales');

  service.hooks(hooks);
}
