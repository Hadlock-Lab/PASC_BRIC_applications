import { ChangeDetectionStrategy, Component, DoCheck, EventEmitter, HostBinding, Output } from '@angular/core';
import { Dispatch } from '@ngxs-labs/dispatch-decorator';
import { ViewSelectSnapshot } from '@ngxs-labs/select-snapshot';
import { EdgeTypeItemList, NodeTypeItemList } from '@spoke-bric/components/molecules';
import { ConfigureNeighborhoodSettingsChange } from '@spoke-bric/components/organisms';
import { NeighborhoodExplorerSettings, NodeEdgeDefaultSettings } from '@spoke-bric/services';
import {
  ConfigureNeighborhoodSettings,
  ExecOrderActions,
  NetworksActions,
  Node,
  NodeEdgeDefaultSettingsSelectors,
  PASCSearchCacheActions,
  PASCSearchCacheSelectors,
  SPOKE_METAGRAPH_EDGES,
  SPOKE_NODE_TYPE_COLOR_MAPPING as COLOR_MAPPING,
} from '@spoke-bric/state';
import { produce } from 'immer';
import { PASCNodeSearch } from '../pasc-path-explorer-form-behavior/pasc-path-explorer-form-behavior.component';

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

/** Update handler types */
type UpdateHandlers = {
  [K in keyof ConfigureNeighborhoodSettings]?: (this: PASCNeighborhoodExpansionBehaviorComponent, value: ConfigureNeighborhoodSettings[K]) => void;
};

/** Unique search group */
const SEARCH_ID = 'pasc-neighborhood-explorer-node-search';

/** Search prefix */
const SEARCH_PREFIX = 'name:';

/** All node items */
const NODE_ITEMS: NodeTypeItemList[] = Object.keys(COLOR_MAPPING)
  .map((type) => ({
    name: type,
    checkBoxSelected: DEFAULT_CHECKED_NODES_NAMES.includes(type),
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

/** All edge items */
const EDGE_ITEMS: EdgeTypeItemList[] = SPOKE_METAGRAPH_EDGES.map((edge) => ({
  ...edge,
  checkBoxSelected: DEFAULT_CHECKED_EDGES_NAMES.includes(edge.edgeType),
  edge: edge.edgeType,
  fromNodeIcon: 'album',
  toNodeIcon: 'album',
  fromNodeIconColor: COLOR_MAPPING[edge.fromNode],
  toNodeIconColor: COLOR_MAPPING[edge.toNode],
})).sort((a, b) => a.edgeType.localeCompare(b.edgeType));

/** Initial/empty settings */
const INITIAL_SETTINGS: ConfigureNeighborhoodSettings = {
  node: { name: '', identifier: '', type: '', color: '' },
  nodeFilters1: [],
  edgeFilters1: [],
  nodeFilters2: [],
  edgeFilters2: [],
  metagraphView: false,
  maxNeighborhoodSize: 500,
};

/**
 * Neighborhood Explorer Copy behavioral component
 */
@Component({
  selector: 'pasc-neighborhood-expansion-behavior',
  templateUrl: './pasc-neighborhood-expansion-behavior.component.html',
  styleUrls: ['./pasc-neighborhood-expansion-behavior.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PASCNeighborhoodExpansionBehaviorComponent implements DoCheck {
  /** HTML Class Name */
  @HostBinding('class') readonly clsName = 'pasc-neighborhood-expansion-behavior';

  /** Emits when closing the form */
  @Output() readonly closeForm = new EventEmitter();

  /** Default settings */
  @ViewSelectSnapshot(NodeEdgeDefaultSettingsSelectors.settings)
  globalDefaultSettings: NodeEdgeDefaultSettings;

  /** Query node search results */
  @ViewSelectSnapshot(PASCSearchCacheSelectors.searchResult)
  queryNodeSearch: (id: string, search: string) => PASCNodeSearch[];

  /** Current search */
  search = '';

  /** Current search results */
  searchNodes: Node[] = [];

  /** Node types 1 */
  nodeList1: NodeTypeItemList[] = [];
  /** Edge types 1 */
  edgeList1: EdgeTypeItemList[] = [];

  /** Node types 2 */
  nodeList2: NodeTypeItemList[] = [];
  /** Edge types 2 */
  edgeList2: EdgeTypeItemList[] = [];

  /** Current settings */
  settings = INITIAL_SETTINGS;

  /** Gets local default settings if not null otherwise get global default settings */
  get defaultSettings(): NodeEdgeDefaultSettings {
    return this.localDefaultSettings ?? this.globalDefaultSettings;
  }

  /** Sets local default settings */
  set defaultSettings(settings: NodeEdgeDefaultSettings) {
    this.localDefaultSettings = settings;
  }

  /** Additional handlers during setting change */
  private readonly updateHandlers: UpdateHandlers = {
    node: this.updateFirstNeighborhood,
    nodeFilters1: this.updateSecondNeighborhood,
  };

  /** Last seen query function */
  private previousQueryNodeSearch?: (id: string, search: string) => PASCNodeSearch[] = undefined;

  /** Per explorer default settings */
  private localDefaultSettings?: NodeEdgeDefaultSettings;

  /** Check if new search results are available */
  ngDoCheck(): void {
    if (this.queryNodeSearch !== this.previousQueryNodeSearch) {
      this.updateSearchNodes();
      this.previousQueryNodeSearch = this.queryNodeSearch;
    }
  }

  /**
   * Perform a search
   *
   * @param search New search
   * @returns Search action
   */
  @Dispatch()
  doSearch(search: string): unknown {
    const trimmedSearch = search.trim();
    this.search = trimmedSearch;
    this.updateSearchNodes();
    if (!trimmedSearch) {
      return [];
    }

    return new ExecOrderActions.Debounced(SEARCH_ID, 250, [new PASCSearchCacheActions.PASCSearch(SEARCH_ID, 'any', `${SEARCH_PREFIX}*${trimmedSearch}*`)]);
  }

  /**
   * Updates the value of a single setting
   *
   * @param update Updated setting and new value
   */
  updateSetting([key, value]: ConfigureNeighborhoodSettingsChange): void {
    const typedKey = key as keyof ConfigureNeighborhoodSettings;
    const typedValue = value as never;
    const handler = this.updateHandlers[typedKey];

    handler?.call(this, typedValue);
    this.settings = produce(this.settings, (draft) => {
      draft[typedKey] = typedValue;
    });
  }

  /**
   * Submits and closes the form
   *
   * @returns Submit action
   */
  @Dispatch()
  submit(): unknown {
    const settings = this.getCombinedSettings();
    this.close();
    return new NetworksActions.CreateNeighborhoodExplorerNetwork(settings);
  }

  /**
   * Resets and closes the form
   */
  close(): void {
    this.reset();
    this.closeForm.emit();
  }

  /**
   * Resets all form settings
   */
  reset(): void {
    this.search = '';
    this.searchNodes = [];
    this.nodeList1 = [];
    this.edgeList1 = [];
    this.nodeList2 = [];
    this.edgeList2 = [];
    this.settings = INITIAL_SETTINGS;
    this.previousQueryNodeSearch = undefined;
    this.localDefaultSettings = undefined;
  }

  /**
   * Actions to take when use neighborhood defaults selected
   * @param event Node selected
   */
  defaultClick(event: Node): void {
    this.updateFirstNeighborhood(event);
    this.updateSetting(['node', event]);
    this.updateSetting(['nodeFilters1', this.nodeList1]);
    this.updateSetting(['edgeFilters1', this.edgeList1]);
  }

  /**
   * Updates the search results
   */
  private updateSearchNodes(): void {
    const { search, queryNodeSearch } = this;
    const items = search ? queryNodeSearch(SEARCH_ID, `${SEARCH_PREFIX}*${search}*`) : [];
    const nodes = items.map((item) => ({
      name: item.name,
      identifier: item.identifier,
      type: item.node_type,
      color: COLOR_MAPPING[item.node_type],
    }));
    this.searchNodes = nodes;
  }

  /**
   * Combines the settings with the defaults
   *
   * @returns Settings with defaults applied
   */
  private getCombinedSettings(): NeighborhoodExplorerSettings {
    const PROTEIN_SOURCES = ['TrEMBL', 'SwissProt'];
    const DISEASE_SOURCES = ['Text Mining', 'Knowledge', 'Experiments'];
    const EXPRESSION_LEVELS = ['Not detected', 'Low', 'Medium', 'High'];
    const EXPRESSION_LEVELS_STEP = 25;
    const EXPRESSION_LEVELS_STEPS = EXPRESSION_LEVELS.map((_value, index) => index * EXPRESSION_LEVELS_STEP);
    const selectSources = (sources: string[], enabled: boolean, selectors: boolean[]) => (enabled ? sources.filter((_value, index) => selectors[index]) : []);
    const {
      settings: {
        node: { identifier, type },
        nodeFilters1,
        edgeFilters1,
        nodeFilters2,
        edgeFilters2,
        metagraphView,
        maxNeighborhoodSize,
      },
      defaultSettings: {
        compoundMaxPhaseEnabled,
        compoundMaxPhase,
        uniProtProteinSourceEnabled,
        trEmblEnabled,
        swissProtEnabled,
        geneDiseasesSourcesEnabled,
        textminingEnabled,
        knowledgeEnabled,
        experimentsEnabled,
        textminingZScoreEnabled,
        textminingZScore,
        compoundDiseasePhaseEnabled,
        compoundDiseasePhase,
        proteinConfidenceEnabled,
        proteinConfidence,
        expressionLevelEnabled,
        leftControllerExpressionLevel,
        rightControllerExpressionLevel,
      },
    } = this;
    const expressionSelectors = EXPRESSION_LEVELS_STEPS.map((value) => leftControllerExpressionLevel <= value + EXPRESSION_LEVELS_STEP && rightControllerExpressionLevel >= value);

    return {
      value: identifier,
      nodeType: type,
      attribute: 'identifier',
      nodeFilters: nodeFilters1.map((node) => node.name),
      edgeFilters: edgeFilters1.map((edge) => edge.edgeType),
      nodeFilters2: nodeFilters2.map((node) => node.name),
      edgeFilters2: edgeFilters2.map((edge) => edge.edgeType),
      metagraphView,
      maxNeighborhoodSize,
      cutoffCompoundMaxPhaseEnabled: compoundMaxPhaseEnabled,
      cutoffCompoundMaxPhase: compoundMaxPhase,
      cutoffProteinSourceEnabled: uniProtProteinSourceEnabled,
      cutoffProteinSource: selectSources(PROTEIN_SOURCES, uniProtProteinSourceEnabled, [trEmblEnabled, swissProtEnabled]),
      cutoffDaGDiseasesSourcesEnabled: geneDiseasesSourcesEnabled,
      cutoffDaGDiseasesSources: selectSources(DISEASE_SOURCES, geneDiseasesSourcesEnabled, [textminingEnabled, knowledgeEnabled, experimentsEnabled]),
      cutoffDaGTextminingEnabled: textminingZScoreEnabled,
      cutoffDaGTextmining: textminingZScore,
      cutoffCtDPhaseEnabled: compoundDiseasePhaseEnabled,
      cutoffCtDPhase: compoundDiseasePhase,
      cutoffPiPConfidenceEnabled: proteinConfidenceEnabled,
      cutoffPiPConfidence: proteinConfidence,
      cutoffACTeGLevelEnabled: expressionLevelEnabled,
      cutoffACTeGLevel: selectSources(EXPRESSION_LEVELS, expressionLevelEnabled, expressionSelectors),
    };
  }

  /**
   * Updates node and edge lists based on selected node
   *
   * @param node Selected node
   */
  private updateFirstNeighborhood(node: Node): void {
    const types = new Set([node.type]);
    [this.nodeList1, this.edgeList1] = this.filterNodesAndEdges(types);
  }

  /**
   * Updates node and edge lists based on first set of selected nodes
   *
   * @param nodes Selected nodes
   */
  private updateSecondNeighborhood(nodes: NodeTypeItemList[]): void {
    const types = new Set(nodes.map((item) => item.name));
    [this.nodeList2, this.edgeList2] = this.filterNodesAndEdges(types);
  }

  /**
   * Filters nodes and edges to only include specified types
   *
   * @param types Types to include
   * @returns Filtered nodes and edges
   */
  private filterNodesAndEdges(types: Set<string>): [nodes: NodeTypeItemList[], edges: EdgeTypeItemList[]] {
    const edges = EDGE_ITEMS.filter((item) => types.has(item.fromNode) || types.has(item.toNode));
    const connectedTypes = new Set([...edges.map((item) => item.fromNode), ...edges.map((item) => item.toNode)]);
    const nodes = NODE_ITEMS.filter((item) => connectedTypes.has(item.name));

    return [nodes, edges];
  }
}
