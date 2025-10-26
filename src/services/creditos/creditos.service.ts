// Initializes the `creditos` service on path `/creditos`
import { ServiceAddons } from '@feathersjs/feathers';
import { Application } from '../../declarations';
import { Creditos } from './creditos.class';
import createModel from '../../models/creditos.model';
import hooks from './creditos.hooks';

// Add this service to the service type index
declare module '../../declarations' {
  interface ServiceTypes {
    'creditos': Creditos & ServiceAddons<any>;
  }
}

export default function (app: Application): void {
  const options = {
    Model: createModel(app),
    paginate: app.get('paginate')
  };

  // Initialize our service with any options it requires
  app.use('/creditos', new Creditos(options, app));

  // Get our initialized service so that we can register hooks
  const service = app.service('creditos');

  service.hooks(hooks);
}
