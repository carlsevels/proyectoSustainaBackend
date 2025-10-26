import assert from 'assert';
import app from '../../src/app';

describe('\'instrucciones\' service', () => {
  it('registered the service', () => {
    const service = app.service('instrucciones');

    assert.ok(service, 'Registered the service');
  });
});
