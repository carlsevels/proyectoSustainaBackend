import assert from 'assert';
import app from '../../src/app';

describe('\'puntos\' service', () => {
  it('registered the service', () => {
    const service = app.service('puntos');

    assert.ok(service, 'Registered the service');
  });
});
