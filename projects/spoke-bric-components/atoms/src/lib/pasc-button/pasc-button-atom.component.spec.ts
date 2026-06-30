import { Shallow } from 'shallow-render';

import { PASCButtonComponent } from './pasc-button-atom.component';
import { PASCButtonModule } from './pasc-button-atom.module';


describe('PASCButtonAtom', () => {
  let shallow: Shallow<PASCButtonComponent>;

  beforeEach(() => {
    shallow = new Shallow(PASCButtonComponent, PASCButtonModule);
  });

  it('creates', async () => {
    await expectAsync(shallow.render()).toBeResolved();
  });

  it('has no top level container', async () => {
    const { find } = await shallow.render();
    const container = find('.container');

    expect(container).toHaveFound(0);
  });

  it('properly sets disabled status', async () => {
    const { instance } = await shallow.render({
      bind: { disabled: true },
    });

    expect(instance.disabled).toBe(true);
  });
});
