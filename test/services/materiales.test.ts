import assert from 'assert';
import app from '../../src/app';

describe('\'materiales\' service', () => {
  it('registered the service', () => {
    const service = app.service('materiales');

    assert.ok(service, 'Registered the service');
  });
});
