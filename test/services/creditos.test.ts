import assert from 'assert';
import app from '../../src/app';

describe('\'creditos\' service', () => {
  it('registered the service', () => {
    const service = app.service('creditos');

    assert.ok(service, 'Registered the service');
  });
});
