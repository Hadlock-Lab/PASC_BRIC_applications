import { Shallow } from 'shallow-render';

import { PASCDisclaimerComponent } from './pasc-disclaimer.component';
import { PASCDisclaimerModule } from './pasc-disclaimer.module';


describe('PASC Disclaimer Component', () => {
  let shallow: Shallow<PASCDisclaimerComponent>;

  beforeEach(() => {
    shallow = new Shallow(PASCDisclaimerComponent, PASCDisclaimerModule);
  });

  it('creates', async () => {
    const { instance } = await shallow.render();
    expect(instance).toBeDefined();
  });
});
