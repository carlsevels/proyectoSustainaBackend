import assert from 'assert';
import app from '../../src/app';

describe('\'datosPersonales\' service', () => {
  it('registered the service', () => {
    const service = app.service('datos-personales');

    assert.ok(service, 'Registered the service');
  });
});
