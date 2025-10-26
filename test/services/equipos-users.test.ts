import assert from 'assert';
import app from '../../src/app';

describe('\'equiposUsers\' service', () => {
  it('registered the service', () => {
    const service = app.service('equipos-users');

    assert.ok(service, 'Registered the service');
  });
});
