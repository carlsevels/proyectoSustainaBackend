import assert from 'assert';
import app from '../../src/app';

describe('\'equipos\' service', () => {
  it('registered the service', () => {
    const service = app.service('equipos');

    assert.ok(service, 'Registered the service');
  });
});
