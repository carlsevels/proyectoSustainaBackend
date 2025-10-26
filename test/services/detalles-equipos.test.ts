import assert from 'assert';
import app from '../../src/app';

describe('\'detallesEquipos\' service', () => {
  it('registered the service', () => {
    const service = app.service('detalles-equipos');

    assert.ok(service, 'Registered the service');
  });
});
