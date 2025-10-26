// Initializes the `puntos` service on path `/puntos`
import { ServiceAddons } from '@feathersjs/feathers';
import { Application } from '../../declarations';
import { Puntos } from './puntos.class';
import createModel from '../../models/puntos.model';
import hooks from './puntos.hooks';

// Add this service to the service type index
declare module '../../declarations' {
  interface ServiceTypes {
    'puntos': Puntos & ServiceAddons<any>;
  }
}

export default function (app: Application): void {
  const options = {
    Model: createModel(app),
    paginate: app.get('paginate')
  };

  // Initialize our service with any options it requires
  app.use('/puntos', new Puntos(options, app));

  // Get our initialized service so that we can register hooks
  const service = app.service('puntos');

  service.hooks(hooks);
}
