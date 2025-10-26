import assert from 'assert';
import app from '../../src/app';

describe('\'rolesEquipos\' service', () => {
  it('registered the service', () => {
    const service = app.service('roles-equipos');

    assert.ok(service, 'Registered the service');
  });
});
