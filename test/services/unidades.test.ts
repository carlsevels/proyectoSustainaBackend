import assert from 'assert';
import app from '../../src/app';

describe('\'unidades\' service', () => {
  it('registered the service', () => {
    const service = app.service('unidades');

    assert.ok(service, 'Registered the service');
  });
});
