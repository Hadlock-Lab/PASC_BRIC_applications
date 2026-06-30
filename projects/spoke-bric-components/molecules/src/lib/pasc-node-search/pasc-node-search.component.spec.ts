import { Node } from '@spoke-bric/state';
import { Shallow } from 'shallow-render';

import { PASCNodeSearchComponent } from './pasc-node-search.component';
import { PASCNodeSearchModule } from './pasc-node-search.module';

describe('PASCNodeSearchComponent', () => {
  const node: Node = { name: '', identifier: '', type: '', color: '' };
  let shallow: Shallow<PASCNodeSearchComponent>;

  beforeEach(() => {
    shallow = new Shallow(PASCNodeSearchComponent, PASCNodeSearchModule);
  });

  it('creates', async () => {
    await expectAsync(shallow.render()).toBeResolved();
  });

  describe('onSearch(search)', () => {
    it('clears the selected node', async () => {
      const { instance } = await shallow.render();
      instance.selectedNode = node;
      instance.onSearch('abc');
      expect(instance.selectedNode).toBeUndefined();
    });

    it('emits the search', async () => {
      const { instance, outputs } = await shallow.render();
      instance.onSearch('abc');
      expect(outputs.search.emit).toHaveBeenCalledOnceWith('abc');
    });

    it('does nothing if search isn\'t a string', async () => {
      const { instance, outputs } = await shallow.render();
      instance.onSearch({});
      expect(outputs.search.emit).not.toHaveBeenCalled();
    });
  });
});
