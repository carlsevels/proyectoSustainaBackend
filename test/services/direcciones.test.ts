import assert from 'assert';
import app from '../../src/app';

describe('\'direcciones\' service', () => {
  it('registered the service', () => {
    const service = app.service('direcciones');

    assert.ok(service, 'Registered the service');
  });
});
