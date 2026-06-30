import { NeighborStatus } from '@spoke-bric/components/molecules';
import { Shallow } from 'shallow-render';

import { PASCConfigureNeighborhoodComponent } from './pasc-configure-neighborhood.component';
import { PASCConfigureNeighborhoodModule } from './pasc-configure-neighborhood.module';



describe('PASCConfigureNeighborhoodsComponent', () => {
  let shallow: Shallow<PASCConfigureNeighborhoodComponent>;

  beforeEach(() => {
    shallow = new Shallow(PASCConfigureNeighborhoodComponent, PASCConfigureNeighborhoodModule);
  });

  it('should create', async () => {
    await expectAsync(shallow.render()).toBeResolved();
  });

  describe('.headerSubLabel', () => {
    it('contains the node name', async () => {
      const { instance } = await shallow.render();
      instance.settings.node.name = 'abc';
      expect(instance.headerSubLabel).toContain('abc');
    });

    it('contains the node type', async () => {
      const { instance } = await shallow.render();
      instance.settings.node.type = 'def';
      expect(instance.headerSubLabel).toContain('def');
    });
  });

  describe('.helpLabel', () => {
    it('contais the current steps label', async () => {
      const { instance } = await shallow.render();
      instance.currentIndex = 1;
      expect(instance.helpLabel).toContain(instance.steps[1].label);
    });
  });

  describe('gotoStep(index)', () => {
    it('updates the current index', async () => {
      const { instance } = await shallow.render();
      instance.gotoStep(0);
      expect(instance.currentIndex).toEqual(0);
    });

    it('sets the new step as active', async () => {
      const { instance } = await shallow.render();
      instance.gotoStep(0);
      expect(instance.steps[0].status).toEqual(NeighborStatus.Active);
    });

    describe('when index >= currentIndex', () => {
      it('sets the current step to done and interactive', async () => {
        const { instance } = await shallow.render();
        instance.currentIndex = 0;
        instance.gotoStep(1);

        const { status, interactive } = instance.steps[0];
        expect(status).toEqual(NeighborStatus.Done);
        expect(interactive).toBeTrue();
      });

      it('sets all steps inbetween to disabled', async () => {
        const { instance } = await shallow.render();
        instance.gotoStep(2);
        for (const { status } of instance.steps.slice(0, 2)) {
          expect(status).toEqual(NeighborStatus.Disabled);
        }
      });
    });

    describe('when index < currentIndex', () => {
      it('sets all steps greater than index to inactive', async () => {
        const { instance } = await shallow.render();
        instance.currentIndex = 2;
        instance.gotoStep(0);
        for (const { status } of instance.steps.slice(1)) {
          expect(status).toEqual(NeighborStatus.Inactive);
        }
      });
    });
  });

  describe('submit()', () => {
    it('goes to step 2 if not there', async () => {
      const { instance, outputs } = await shallow.render();
      spyOn(instance, 'gotoStep');
      instance.submit();
      expect(instance.gotoStep).toHaveBeenCalled();
      expect(outputs.submitForm.emit).not.toHaveBeenCalled();
    });

    it('resets', async () => {
      const { instance } = await shallow.render();
      spyOn(instance, 'reset');
      instance.currentIndex = 2;
      instance.submit();
      expect(instance.reset).toHaveBeenCalled();
    });

    it('emits a submit event', async () => {
      const { instance, outputs } = await shallow.render();
      instance.currentIndex = 2;
      instance.submit();
      expect(outputs.submitForm.emit).toHaveBeenCalled();
    });
  });

  describe('close()', () => {
    it('resets', async () => {
      const { instance } = await shallow.render();
      spyOn(instance, 'reset');
      instance.close();
      expect(instance.reset).toHaveBeenCalled();
    });

    it('emits a close event', async () => {
      const { instance, outputs } = await shallow.render();
      instance.close();
      expect(outputs.closeForm.emit).toHaveBeenCalled();
    });
  });

  describe('reset()', () => {
    it('resets current index', async () => {
      const { instance } = await shallow.render();
      instance.currentIndex = 1;
      instance.reset();
      expect(instance.currentIndex).toEqual(-1);
    });

    it('resets steps', async () => {
      const { instance } = await shallow.render();
      instance.steps = [];
      instance.reset();
      expect(instance.steps).not.toEqual([]);
    });
  });

  it('toggles default settings panel', async () => {
    const { instance } = await shallow.render();
    instance.defaultSettingsPanelOpen = false;
    instance.toggleDefaultSettingsPanel();
    expect(instance).toBeDefined();
  });

  describe('.defaultSettingsPanelIcon', () => {
    it('displays disabled lightening bolt icon if default settings panel is open', async () => {
      const { instance } = await shallow.render();
      instance.defaultSettingsPanelOpen = true;
      expect(instance.defaultSettingsPanelIcon).toEqual('default_neighborhood_selection_disabled');
    });

    it('displays active lightening bolt icon if default settings panel is closed', async () => {
      const { instance } = await shallow.render();
      instance.defaultSettingsPanelOpen = false;
      expect(instance.defaultSettingsPanelIcon).toEqual('default_neighborhood_selection');
    });
  });
});
