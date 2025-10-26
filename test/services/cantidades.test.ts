import assert from 'assert';
import app from '../../src/app';

describe('\'cantidades\' service', () => {
  it('registered the service', () => {
    const service = app.service('cantidades');

    assert.ok(service, 'Registered the service');
  });
});
