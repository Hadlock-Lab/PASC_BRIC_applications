import { Shallow } from 'shallow-render';
import { PASCNodeAndEdgeTypeSelectionFormComponent } from './pasc-node-and-edge-type-selection-form.component';
import { PASCNodeAndEdgeTypeSelectionFormModule } from './pasc-node-and-edge-type-selection-form.module';

describe('Node And Edge Type Selection Form Component', () => {
  let shallow: Shallow<PASCNodeAndEdgeTypeSelectionFormComponent>;

  beforeEach(() => {
    shallow = new Shallow(PASCNodeAndEdgeTypeSelectionFormComponent, PASCNodeAndEdgeTypeSelectionFormModule);
  });

  it('creates', async () => {
    const { instance } = await shallow.render();
    expect(instance).toBeDefined();
  });
});
