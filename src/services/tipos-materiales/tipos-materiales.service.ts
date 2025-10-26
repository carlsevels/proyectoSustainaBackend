// Initializes the `tiposMateriales` service on path `/tipos-materiales`
import { ServiceAddons } from '@feathersjs/feathers';
import { Application } from '../../declarations';
import { TiposMateriales } from './tipos-materiales.class';
import createModel from '../../models/tipos-materiales.model';
import hooks from './tipos-materiales.hooks';

// Add this service to the service type index
declare module '../../declarations' {
  interface ServiceTypes {
    'tipos-materiales': TiposMateriales & ServiceAddons<any>;
  }
}

export default function (app: Application): void {
  const options = {
    Model: createModel(app),
    paginate: app.get('paginate')
  };

  // Initialize our service with any options it requires
  app.use('/tipos-materiales', new TiposMateriales(options, app));

  // Get our initialized service so that we can register hooks
  const service = app.service('tipos-materiales');

  service.hooks(hooks);
}
