import { ChangeDetectionStrategy, Component, DoCheck, EventEmitter, Output } from '@angular/core';
import { Dispatch } from '@ngxs-labs/dispatch-decorator';
import { ViewSelectSnapshot } from '@ngxs-labs/select-snapshot';
import { MultiSelectListItem } from '@spoke-bric/components/atoms';
import { EdgeTypeItemList, NodeTypeItemList, OptimalPathForm } from '@spoke-bric/components/molecules';
import { NetworkDataService } from '@spoke-bric/services';
import {
  ExecOrderActions,
  NetworksActions,
  PASCSearchCacheActions,
  PASCSearchCacheSelectors,
  SPOKE_NODE_TYPE_COLOR_MAPPING,
  SpokeMetagraphDataSelectors,
} from '@spoke-bric/state';
import { produce } from 'immer';
import { forkJoin, map } from 'rxjs';

const DEFAULT_CHECKED_EDGES_NAMES = [
  'PRESENTS_DpS',
  'INCREASEDIN_PiD',
  'DECREASEDIN_PdD',
  'ASSOCIATES_DaG'
];

const DEFAULT_CHECKED_NODES_NAMES = [
  'Disease',
  'Symptom',
  'Protein',
  'Gene'
];

/**
 * Node search
 */
export interface PASCNodeSearch {
  /**
   * node type
   */
  // eslint-disable-next-line @typescript-eslint/naming-convention
  node_type: string;

  /**
   * node identifier
   */
  identifier: string;

  /**
   * node name
   */
  name: string;

  /**
   * node description
   */
  description: string;

  /**
   * node score
   */
  score: number;
}

/**
 * OptimalPathForm Behavior Component
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'pasc-path-explorer-form-behavior',
  templateUrl: './pasc-path-explorer-form-behavior.component.html',
  styleUrls: ['./pasc-path-explorer-form-behavior.component.scss']
})
export class PASCPathExplorerFormBehaviorComponent implements DoCheck {
  /** Emits when the form is closed */
  @Output() readonly closeForm = new EventEmitter();

  withExamples=true;

  /**
   * Select  of optimal path form behavior component
   */
  @ViewSelectSnapshot(SpokeMetagraphDataSelectors.nodeTypeList)
  defaultItemNodeTypeList: NodeTypeItemList[];

  itemNodeTypeList: NodeTypeItemList[];
  
  /**
   * View select snapshot of optimal path form behavior component
  */
 @ViewSelectSnapshot(SpokeMetagraphDataSelectors.edgeTypeList)
 defaultItemEdgeTypeList: EdgeTypeItemList[];

 itemEdgeTypeList: EdgeTypeItemList[];
 
  /**
   * Query Start node list of optimal path form behavior component
   */
  @ViewSelectSnapshot(PASCSearchCacheSelectors.searchResult)
  queryStartNodeList: (id: string, search: string) => PASCNodeSearch[];

  /**
   * Query end node list of optimal path form behavior component
   */
  @ViewSelectSnapshot(PASCSearchCacheSelectors.searchResult)
  queryEndNodeList: (id: string, search: string) => PASCNodeSearch[];

  /**
   * Search start node data of optimal path form behavior component
   */
  searchStartNodeData: PASCNodeSearch[] = [];

  /**
   * Search end node data of optimal path form behavior component
   */
  searchEndNodeData: PASCNodeSearch[] = [];

  /**
   * Gets start node list
   */
  startNodeList: MultiSelectListItem[];

  /**
    * Gets start node list
    */
  endNodeList: MultiSelectListItem[];

  /**
   * Start node search value of optimal path form behavior component
   */
  startNodeSearchValue = 'name:';

  /**
    * End node search value of optimal path form behavior component
    */
  endNodeSearchValue = 'name:';

  /** Selected start nodes */
  selectedStartNodes: PASCNodeSearch[] = [];

  /** Selected end nodes */
  selectedEndNodes: PASCNodeSearch[] = [];

  /**
   * Start node id of optimal path form behavior component
   */
  private startNodeID = 'start-node-optimal-path';

  /**
   * End node id of optimal path form behavior component
   */
  private endNodeID = 'end-node-optimal-path';

  /**
   * Any type of optimal path form behavior component
   */
  private anyType = 'any';

  /** Last seen start query function */
  private previousQueryStartNodeSearch?: (id: string, search: string) => PASCNodeSearch[] = undefined;

  /** Last seen start query function */
  private previousQueryEndNodeSearch?: (id: string, search: string) => PASCNodeSearch[] = undefined;

  /**
   * Creates an instance of optimal path form behavior component.
   * @param networkDataService
   */
  constructor(
    readonly networkDataService: NetworkDataService
  ) { }

  /**
   * Selected start nodes change
   * @param event node list
   */
  selectedStartNodesChange(event: MultiSelectListItem[]): void {
    for (const node of event) {
      const searchedNodes = this.queryStartNodeList(this.startNodeID, this.startNodeSearchValue);
      const searchedNode = searchedNodes.find(nodee => nodee.name === node.name);
      if (searchedNode) {
        this.selectedStartNodes.push(searchedNode);
      }
    }
  }

  /**
   * Selected end nodes change
   * @param event node list
   */
  selectedEndNodesChange(event: MultiSelectListItem[]): void {
    for (const node of event) {
      const searchedNodes = this.queryEndNodeList(this.endNodeID, this.endNodeSearchValue);
      const searchedNode = searchedNodes.find(nodee => nodee.name === node.name);
      if (searchedNode) {
        this.selectedEndNodes.push(searchedNode);
      }
    }
  }

  /**
   * Dispatch  of optimal path form component state 
   */
  @Dispatch({ cancelUncompleted: true })
  submitOptimalPathFormCopy(event: OptimalPathForm) {
    const searchStartNodeData = Array.from(new Set(this.searchStartNodeData.concat(this.selectedStartNodes)));
    const searchEndNodeData = Array.from(new Set(this.searchEndNodeData.concat(this.selectedEndNodes)));
    const startNodeIdentifier = this.getNodeInfo(event.selectedOptionsStartNodes, searchStartNodeData);
    const endNodeIdentifier = this.getNodeInfo(event.selectedOptionsEndNodes, searchEndNodeData);
    this.startNodeSearchValue = 'name:';
    this.endNodeSearchValue = 'name:';

    return forkJoin({
      requestStartNodeIds: this.networkDataService.getInternalIds(startNodeIdentifier),
      requestEndNodeIds: this.networkDataService.getInternalIds(endNodeIdentifier),
    }).pipe(
      map(({ requestStartNodeIds, requestEndNodeIds }) => {
        const newEvent = produce(event, draft => {
          draft.selectedOptionsStartNodes = requestStartNodeIds;
          draft.selectedOptionsEndNodes = requestEndNodeIds;
        });

        this.closeForm.emit();
        return new NetworksActions.CreateOptimalPathNetwork(newEvent);
      })
    );
  }

  /**
   * Gets node info
   * @param selectedNodes
   * @param nodeSearch
   * @returns node info
   */
  private getNodeInfo(selectedNodes: string[], nodeSearch: PASCNodeSearch[]): string[] {
    const result = [];
    for (const node of selectedNodes) {
      for (const nodeData of nodeSearch) {
        if (nodeData.name === node) {
          result.push(`(${nodeData.identifier},${nodeData.node_type})`);
        }
      }
    }
    return result;
  }

  /**
   * On init of optimal path form behavior copy component
   */
  ngOnInit(): void {
    this.itemEdgeTypeList = this.defaultItemEdgeTypeList.map((item) => ({
      ...item,
      checkBoxSelected: DEFAULT_CHECKED_EDGES_NAMES.includes(item.edgeType),
    }));
    this.itemNodeTypeList = this.defaultItemNodeTypeList.map((item) => ({
      ...item,
      checkBoxSelected: DEFAULT_CHECKED_NODES_NAMES.includes(item.name),
    }));
  }

  /**
   * Dispatch search start node event
   */
  @Dispatch()
  getSearchStartNode(event: string) {
    const trimmedSearch = event.trim();
    if (/^\s*$/.test(trimmedSearch)) {
      this.startNodeSearchValue = 'name:';
      return [];
    } else {
      this.startNodeSearchValue = `name:*${trimmedSearch}*`;
      return new ExecOrderActions.Debounced(
        this.startNodeID, 250,
        new PASCSearchCacheActions.PASCSearch(this.startNodeID, this.anyType, this.startNodeSearchValue)
      );
    }
  }

  /**
   * Dispatch search end node event
   */
  @Dispatch()
  getSearchEndNode(event: string) {
    const trimmedSearch = event.trim();
    if (/^\s*$/.test(trimmedSearch)) {
      this.endNodeSearchValue = 'name:';
      return [];
    } else {
      this.endNodeSearchValue = `name:*${trimmedSearch}*`;
      return new ExecOrderActions.Debounced(
        this.endNodeID, 250,
        new PASCSearchCacheActions.PASCSearch(this.endNodeID, this.anyType, this.endNodeSearchValue)
      );
    }
  }

  /** Check if new search results are available */
  ngDoCheck(): void {
    const { queryStartNodeList, queryEndNodeList } = this;

    if (queryStartNodeList !== this.previousQueryStartNodeSearch) {
      const { startNodeID, startNodeSearchValue } = this;
      [this.searchStartNodeData, this.startNodeList] = this.updateSearchNodes(
        queryStartNodeList, startNodeID, startNodeSearchValue
      );
      this.previousQueryStartNodeSearch = queryStartNodeList;
    }

    if (queryEndNodeList !== this.previousQueryEndNodeSearch) {
      const { endNodeID, endNodeSearchValue } = this;
      [this.searchEndNodeData, this.endNodeList] = this.updateSearchNodes(
        queryEndNodeList, endNodeID, endNodeSearchValue
      );
      this.previousQueryEndNodeSearch = queryEndNodeList;
    }
  }

  /**
   * Updates the search results
   */
  updateSearchNodes(
    query: (id: string, search: string) => PASCNodeSearch[],
    id: string,
    search: string
  ): [result: PASCNodeSearch[], listItems: MultiSelectListItem[]] {
    const result = search !== 'name:' ? query(id, search) : [];
    return [result, result.map(item => ({
      name: item.name,
      type: item.node_type,
      color: SPOKE_NODE_TYPE_COLOR_MAPPING[item.node_type]
    }))];
  }
}
