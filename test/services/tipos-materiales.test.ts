import assert from 'assert';
import app from '../../src/app';

describe('\'tiposMateriales\' service', () => {
  it('registered the service', () => {
    const service = app.service('tipos-materiales');

    assert.ok(service, 'Registered the service');
  });
});
