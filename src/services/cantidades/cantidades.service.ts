// Initializes the `cantidades` service on path `/cantidades`
import { ServiceAddons } from '@feathersjs/feathers';
import { Application } from '../../declarations';
import { Cantidades } from './cantidades.class';
import createModel from '../../models/cantidades.model';
import hooks from './cantidades.hooks';

// Add this service to the service type index
declare module '../../declarations' {
  interface ServiceTypes {
    'cantidades': Cantidades & ServiceAddons<any>;
  }
}

export default function (app: Application): void {
  const options = {
    Model: createModel(app),
    paginate: app.get('paginate')
  };

  // Initialize our service with any options it requires
  app.use('/cantidades', new Cantidades(options, app));

  // Get our initialized service so that we can register hooks
  const service = app.service('cantidades');

  service.hooks(hooks);
}
