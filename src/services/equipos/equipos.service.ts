// Initializes the `equipos` service on path `/equipos`
import { ServiceAddons } from '@feathersjs/feathers';
import { Application } from '../../declarations';
import { Equipos } from './equipos.class';
import createModel from '../../models/equipos.model';
import hooks from './equipos.hooks';

// Add this service to the service type index
declare module '../../declarations' {
  interface ServiceTypes {
    'equipos': Equipos & ServiceAddons<any>;
  }
}

export default function (app: Application): void {
  const options = {
    Model: createModel(app),
    paginate: app.get('paginate')
  };

  // Initialize our service with any options it requires
  app.use('/equipos', new Equipos(options, app));

  // Get our initialized service so that we can register hooks
  const service = app.service('equipos');

  service.hooks(hooks);
}
