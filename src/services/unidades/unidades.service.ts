// Initializes the `unidades` service on path `/unidades`
import { ServiceAddons } from '@feathersjs/feathers';
import { Application } from '../../declarations';
import { Unidades } from './unidades.class';
import createModel from '../../models/unidades.model';
import hooks from './unidades.hooks';

// Add this service to the service type index
declare module '../../declarations' {
  interface ServiceTypes {
    'unidades': Unidades & ServiceAddons<any>;
  }
}

export default function (app: Application): void {
  const options = {
    Model: createModel(app),
    paginate: app.get('paginate')
  };

  // Initialize our service with any options it requires
  app.use('/unidades', new Unidades(options, app));

  // Get our initialized service so that we can register hooks
  const service = app.service('unidades');

  service.hooks(hooks);
}
