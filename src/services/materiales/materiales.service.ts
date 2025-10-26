// Initializes the `materiales` service on path `/materiales`
import { ServiceAddons } from '@feathersjs/feathers';
import { Application } from '../../declarations';
import { Materiales } from './materiales.class';
import createModel from '../../models/materiales.model';
import hooks from './materiales.hooks';

// Add this service to the service type index
declare module '../../declarations' {
  interface ServiceTypes {
    'materiales': Materiales & ServiceAddons<any>;
  }
}

export default function (app: Application): void {
  const options = {
    Model: createModel(app),
    paginate: app.get('paginate')
  };

  // Initialize our service with any options it requires
  app.use('/materiales', new Materiales(options, app));

  // Get our initialized service so that we can register hooks
  const service = app.service('materiales');

  service.hooks(hooks);
}
