import { TestBed } from '@angular/core/testing';
import { MultiSelectListItem } from '@spoke-bric/components/atoms';
import { OptimalPathForm } from '@spoke-bric/components/molecules';
import { NetworkDataService } from '@spoke-bric/services';
import { BricMockStateModule } from '@spoke-bric/state';
import { firstValueFrom, of } from 'rxjs';
import { Shallow } from 'shallow-render';

import { fixViewSelectSnapshotBug } from '../utils/view-select-snapshot-fix';
import { PASCPathExplorerFormBehaviorModule } from './pasc-path-explorer-form-behavior.module';
import { PASCNodeSearch, PASCPathExplorerFormBehaviorComponent } from './pasc-path-explorer-form-behavior.component';


fixViewSelectSnapshotBug(PASCPathExplorerFormBehaviorComponent);

describe('OptimalPathFormBehaviorComponent', () => {

  let shallow: Shallow<PASCPathExplorerFormBehaviorComponent>;

  const event: OptimalPathForm = {
    maxNoOfOutputNodes: 0,
    maxPathLength: 0,
    filteredEdgeList: [],
    filteredNodeList: [],
    selectedOptionsStartNodes: ['startNode1'],
    selectedOptionsEndNodes: ['endNode1']
  };

  const nodeSearchData: PASCNodeSearch[] = [{
    // eslint-disable-next-line @typescript-eslint/naming-convention
    node_type: 'start-nodes',
    identifier: 'ABG1',
    name: 'startNode1',
    description: 'startNode1',
    score: 90
  }, {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    node_type: 'end-nodes',
    identifier: 'XYZ1',
    name: 'endNode1',
    description: 'endNode1',
    score: 90
  }];

  const searchData2: PASCNodeSearch[] = [{
    // eslint-disable-next-line @typescript-eslint/naming-convention
    node_type: 'start-nodes',
    identifier: 'ABG1',
    name: 'ABC',
    description: 'startNode1',
    score: 90
  }, {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    node_type: 'end-nodes',
    identifier: 'XYZ1',
    name: 'Florida',
    description: 'endNode1',
    score: 90
  }];

  const nodeList: MultiSelectListItem[] = [
    {
      type: 'Disease',
      name: 'ABC',
      color: '#880E4F'
    },
    {
      type: 'Gene',
      name: 'California',
      color: '#6A1B9A'
    },
    {
      type: 'Pathway',
      name: 'Florida',
      color: '#F57C00'
    },
    {
      type: 'Pharmacologic',
      name: 'Texas',
      color: '#90CAF9'
    },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [BricMockStateModule.forRoot({
        mockStorage: true,
        disableLoggerPlugin: true,
        disableDevToolsPlugin: true
      })]
    });

    shallow = new Shallow(PASCPathExplorerFormBehaviorComponent, PASCPathExplorerFormBehaviorModule);
  });


  it('creates', async () => {
    const { instance } = await shallow.render();
    const spyQueryStartNode = jasmine.createSpy<PASCPathExplorerFormBehaviorComponent['queryStartNodeList']>();
    spyOnProperty(instance, 'queryStartNodeList', 'get').and.returnValue(spyQueryStartNode);
    spyQueryStartNode.and.returnValue(nodeSearchData);

    const spyQueryEndNode = jasmine.createSpy<PASCPathExplorerFormBehaviorComponent['queryEndNodeList']>();
    spyOnProperty(instance, 'queryEndNodeList', 'get').and.returnValue(spyQueryEndNode);
    spyQueryEndNode.and.returnValue(nodeSearchData);

    expect(instance).toBeDefined();
  });

  it('get startNodeList', async () => {
    const { instance } = await shallow.render();
    const spyQueryStartNode = jasmine.createSpy<PASCPathExplorerFormBehaviorComponent['queryStartNodeList']>();
    spyOnProperty(instance, 'queryStartNodeList', 'get').and.returnValue(spyQueryStartNode);
    spyQueryStartNode.and.returnValue(nodeSearchData);
    instance.getSearchStartNode('abc');
    expect(instance.startNodeList).toBeDefined();
  });

  it('get endNodeList', async () => {
    const { instance } = await shallow.render();
    const spyQueryEndNode = jasmine.createSpy<PASCPathExplorerFormBehaviorComponent['queryEndNodeList']>();
    spyOnProperty(instance, 'queryEndNodeList', 'get').and.returnValue(spyQueryEndNode);
    spyQueryEndNode.and.returnValue(nodeSearchData);
    instance.getSearchEndNode('abc');
    expect(instance.endNodeList).toBeDefined();
  });

  it('submit form', async () => {
    const { instance, inject } = await shallow.render();
    const service = inject(NetworkDataService);
    spyOn(service, 'getInternalIds').and.returnValue(of([]));
    instance.searchStartNodeData = nodeSearchData;
    instance.searchEndNodeData = nodeSearchData;
    const obs = instance.submitOptimalPathFormCopy(event);
    const result = await firstValueFrom(obs);
    expect(result).toBeDefined();
  });

  it('closes the form', async () => {
    const { instance, inject, outputs } = await shallow.render();
    const service = inject(NetworkDataService);
    spyOn(service, 'getInternalIds').and.returnValue(of([]));

    instance.searchEndNodeData = instance.searchStartNodeData = [];
    await firstValueFrom(instance.submitOptimalPathFormCopy(event));
    expect(outputs.closeForm.emit).toHaveBeenCalled();
  });

  it('get search start node', async () => {
    const { instance } = await shallow.render();
    instance.getSearchStartNode('abcd');
  });

  it('get search end node', async () => {
    const { instance } = await shallow.render();
    instance.getSearchEndNode('pqrs');
  });

  describe('.startNodeList', () => {
    it('returns an empty array for empty searches', async () => {
      const { instance } = await shallow.render();
      expect(instance.startNodeList).toEqual([]);
    });
  });

  describe('.endNodeList', () => {
    it('returns an empty array for empty searches', async () => {
      const { instance } = await shallow.render();
      expect(instance.endNodeList).toEqual([]);
    });
  });

  describe('getSearchStartNode(search)', () => {
    it('returns no action if search is empty', async () => {
      const { instance } = await shallow.render();
      expect(instance.getSearchStartNode('')).toEqual([]);
    });
  });

  describe('getSearchEndNode(search)', () => {
    it('returns no action if search is empty', async () => {
      const { instance } = await shallow.render();
      expect(instance.getSearchEndNode('')).toEqual([]);
    });
  });


  it('updates search start nodes if query changes', async () => {
    const { instance } = await shallow.render();
    instance.endNodeSearchValue = 'name:abc';
    instance.startNodeSearchValue = 'name:abc';
    spyOnProperty(instance, 'queryStartNodeList').and.returnValue(() => nodeSearchData);
    spyOnProperty(instance, 'queryEndNodeList').and.returnValue(() => nodeSearchData);
    instance.ngDoCheck();
    expect(instance.searchEndNodeData).toEqual(nodeSearchData);
  });

  it('changes selected start nodes', async () => {
    const { instance } = await shallow.render();
    spyOnProperty(instance, 'queryStartNodeList').and.returnValue(() => searchData2);
    instance.selectedStartNodesChange(nodeList);
    expect(instance.selectedStartNodes.length).toEqual(2);
  });

  it('changes selected end nodes', async () => {
    const { instance } = await shallow.render();
    spyOnProperty(instance, 'queryEndNodeList').and.returnValue(() => searchData2);
    instance.selectedEndNodesChange(nodeList);
    expect(instance.selectedEndNodes.length).toEqual(2);
  });
});
