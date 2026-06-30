import { TestBed } from '@angular/core/testing';
import { BricMockStateModule, ConfigureNeighborhoodSettings, ExecOrderActions, NetworksActions, Node } from '@spoke-bric/state';
import { produce } from 'immer';
import { Shallow } from 'shallow-render';

import { NodeSearch } from '../optimal-path-form-behavior/optimal-path-form-behavior.component';
import { fixViewSelectSnapshotBug } from '../utils/view-select-snapshot-fix';
import { PASCNeighborhoodExpansionBehaviorComponent } from './pasc-neighborhood-expansion-behavior.component';
import { PASCNeighborhoodExpansionBehaviorModule } from './pasc-neighborhood-expansion-behavior.module';

fixViewSelectSnapshotBug(PASCNeighborhoodExpansionBehaviorComponent);

describe('PASCNeighborhoodExpansionBehaviorComponent', () => {
  let shallow: Shallow<PASCNeighborhoodExpansionBehaviorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        BricMockStateModule.forRoot({
          mockStorage: true,
          disableLoggerPlugin: true,
          disableDevToolsPlugin: true,
        }),
      ],
    });

    shallow = new Shallow(PASCNeighborhoodExpansionBehaviorComponent, PASCNeighborhoodExpansionBehaviorModule);
  });

  it('creates', async () => {
    await expectAsync(shallow.render()).toBeResolved();
  });

  describe('ngDoCheck()', () => {
    it('updates search nodes if query changes', async () => {
      const { instance } = await shallow.render();
      const spy = spyOn(instance as never, 'updateSearchNodes');
      spyOnProperty(instance, 'queryNodeSearch').and.returnValue(() => []);

      instance.ngDoCheck();
      expect(spy).toHaveBeenCalled();
    });
  });

  describe('doSearch(search)', () => {
    const searchResult: NodeSearch = {
      // eslint-disable-next-line @typescript-eslint/naming-convention
      node_type: '',
      identifier: '',
      name: '',
      description: '',
      score: 0,
    };

    it('updates search nodes', async () => {
      const { instance } = await shallow.render();
      const spy = spyOn(instance as never, 'updateSearchNodes');

      instance.doSearch('abc');
      expect(spy).toHaveBeenCalled();
    });

    it('returns a search action', async () => {
      const { instance } = await shallow.render();
      spyOnProperty(instance, 'queryNodeSearch').and.returnValue(() => [searchResult]);

      const result = instance.doSearch('abc');
      expect(result).toEqual(jasmine.any(ExecOrderActions.Debounced));
    });

    it('does not emit empty searches', async () => {
      const { instance } = await shallow.render();
      expect(instance.doSearch('')).toEqual([]);
    });
  });

  describe('updateSetting(update)', () => {
    it('updates the settings object', async () => {
      const { instance } = await shallow.render();
      instance.updateSetting(['metagraphView', true]);
      expect(instance.settings.metagraphView).toBeTrue();
    });

    it('updates the settings object', async () => {
      const { instance } = await shallow.render();
      const node = { name: '', identifier: '', type: 'Compound', color: '' };
      instance.updateSetting(['node', node]);
      expect(instance.settings.node).toEqual(node);
    });

    it('runs handlers if defined', async () => {
      const { instance } = await shallow.render();
      const nodes = [{ name: 'Compound', checkBoxSelected: false }];

      instance.updateSetting(['nodeFilters1', nodes]);
      expect(instance.nodeList2).not.toEqual([]);
    });
    // TODO
  });

  describe('submit()', () => {
    it('closes the form', async () => {
      const { instance } = await shallow.render();
      // @ts-expect-error Fake default settings
      spyOnProperty(instance, 'defaultSettings').and.returnValue({});
      spyOn(instance, 'close');

      instance.submit();
      expect(instance.close).toHaveBeenCalled();
    });

    it('returns a create neighborhood explorer network action', async () => {
      const { instance } = await shallow.render();
      // @ts-expect-error Fake default settings
      spyOnProperty(instance, 'defaultSettings').and.returnValue({
        uniProtProteinSourceEnabled: true,
        expressionLevelEnabled: true,
        leftControllerExpressionLevel: 30,
        rightControllerExpressionLevel: 60,
      });

      instance.settings = produce(instance.settings, (draft) => {
        draft.nodeFilters1 = [{ name: '', checkBoxSelected: false }];
        draft.nodeFilters2 = [{ name: '', checkBoxSelected: false }];
        // @ts-expect-error Fake edge item
        draft.edgeFilters1 = [{ edgeType: '' }];
        // @ts-expect-error Fake edge item
        draft.edgeFilters2 = [{ edgeType: '' }];
      });

      const result = instance.submit();
      expect(result).toEqual(jasmine.any(NetworksActions.CreateNeighborhoodExplorerNetwork));
    });
  });

  describe('close()', () => {
    it('resets the form', async () => {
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
    it('resets all form values', async () => {
      const { instance } = await shallow.render();
      instance.search = 'abc';
      instance.reset();
      expect(instance.search).toEqual('');
    });
  });

  describe('defaultClick()', () => {
    const testNode: Node = {
      name: 'node',
      identifier: '000',
      color: 'black',
      type: 'type',
    };
    const testSettings: ConfigureNeighborhoodSettings = {
      node: testNode,
      nodeFilters1: [],
      edgeFilters1: [],
      nodeFilters2: [],
      edgeFilters2: [],
      metagraphView: false,
      maxNeighborhoodSize: 500,
    };

    it('resets all form values', async () => {
      const { instance } = await shallow.render();
      instance.defaultClick(testNode);
      expect(instance.nodeList1).toEqual([]);
      expect(instance.edgeList1).toEqual([]);
      expect(instance.settings).toEqual(testSettings);
    });
  });

  describe('default settings', () => {
    const settings = {
      autoCompleteNetwork: false,
      compoundMaxPhaseEnabled: false,
      compoundMaxPhase: 3,
      uniProtProteinSourceEnabled: false,
      trEmblEnabled: false,
      swissProtEnabled: false,
      selectedNodeList: [],
      selectedEdgeList: [],
      expressionLevelEnabled: false,
      leftControllerExpressionLevel: 38,
      rightControllerExpressionLevel: 100,
      compoundDiseasePhaseEnabled: false,
      compoundDiseasePhase: 3,
      geneDiseasesSourcesEnabled: false,
      textminingEnabled: false,
      knowledgeEnabled: false,
      experimentsEnabled: false,
      textminingZScoreEnabled: false,
      textminingZScore: 3,
      proteinConfidenceEnabled: false,
      proteinConfidence: 0.7,
      seapvalueCutoffEnabled: false,
      seapvalueCutoff: 1e-10,
    };

    it('get and set default settings', async () => {
      const { instance } = await shallow.render();
      instance.defaultSettings = settings;
      expect(instance.defaultSettings).toBe(settings);
    });
  });
});
