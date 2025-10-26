import assert from 'assert';
import app from '../../src/app';

describe('\'ubicaciones\' service', () => {
  it('registered the service', () => {
    const service = app.service('ubicaciones');

    assert.ok(service, 'Registered the service');
  });
});
