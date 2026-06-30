import { DoCheck, EventEmitter } from '@angular/core';
import { MultiSelectListItem } from '@spoke-bric/components/atoms';
import { EdgeTypeItemList, NodeTypeItemList, OptimalPathForm } from '@spoke-bric/components/molecules';
import { NetworkDataService } from '@spoke-bric/services';
import { ExecOrderActions, NetworksActions } from '@spoke-bric/state';
import * as i0 from "@angular/core";
/**
 * Node search
 */
export interface PASCNodeSearch {
    /**
     * node type
     */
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
export declare class PASCPathExplorerFormBehaviorComponent implements DoCheck {
    readonly networkDataService: NetworkDataService;
    /** Emits when the form is closed */
    readonly closeForm: EventEmitter<any>;
    withExamples: boolean;
    /**
     * Select  of optimal path form behavior component
     */
    defaultItemNodeTypeList: NodeTypeItemList[];
    itemNodeTypeList: NodeTypeItemList[];
    /**
     * View select snapshot of optimal path form behavior component
    */
    defaultItemEdgeTypeList: EdgeTypeItemList[];
    itemEdgeTypeList: EdgeTypeItemList[];
    /**
     * Query Start node list of optimal path form behavior component
     */
    queryStartNodeList: (id: string, search: string) => PASCNodeSearch[];
    /**
     * Query end node list of optimal path form behavior component
     */
    queryEndNodeList: (id: string, search: string) => PASCNodeSearch[];
    /**
     * Search start node data of optimal path form behavior component
     */
    searchStartNodeData: PASCNodeSearch[];
    /**
     * Search end node data of optimal path form behavior component
     */
    searchEndNodeData: PASCNodeSearch[];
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
    startNodeSearchValue: string;
    /**
      * End node search value of optimal path form behavior component
      */
    endNodeSearchValue: string;
    /** Selected start nodes */
    selectedStartNodes: PASCNodeSearch[];
    /** Selected end nodes */
    selectedEndNodes: PASCNodeSearch[];
    /**
     * Start node id of optimal path form behavior component
     */
    private startNodeID;
    /**
     * End node id of optimal path form behavior component
     */
    private endNodeID;
    /**
     * Any type of optimal path form behavior component
     */
    private anyType;
    /** Last seen start query function */
    private previousQueryStartNodeSearch?;
    /** Last seen start query function */
    private previousQueryEndNodeSearch?;
    /**
     * Creates an instance of optimal path form behavior component.
     * @param networkDataService
     */
    constructor(networkDataService: NetworkDataService);
    /**
     * Selected start nodes change
     * @param event node list
     */
    selectedStartNodesChange(event: MultiSelectListItem[]): void;
    /**
     * Selected end nodes change
     * @param event node list
     */
    selectedEndNodesChange(event: MultiSelectListItem[]): void;
    /**
     * Dispatch  of optimal path form component state
     */
    submitOptimalPathFormCopy(event: OptimalPathForm): import("rxjs").Observable<NetworksActions.CreateOptimalPathNetwork>;
    /**
     * Gets node info
     * @param selectedNodes
     * @param nodeSearch
     * @returns node info
     */
    private getNodeInfo;
    /**
     * On init of optimal path form behavior copy component
     */
    ngOnInit(): void;
    /**
     * Dispatch search start node event
     */
    getSearchStartNode(event: string): ExecOrderActions.Debounced | never[];
    /**
     * Dispatch search end node event
     */
    getSearchEndNode(event: string): ExecOrderActions.Debounced | never[];
    /** Check if new search results are available */
    ngDoCheck(): void;
    /**
     * Updates the search results
     */
    updateSearchNodes(query: (id: string, search: string) => PASCNodeSearch[], id: string, search: string): [result: PASCNodeSearch[], listItems: MultiSelectListItem[]];
    static ɵfac: i0.ɵɵFactoryDeclaration<PASCPathExplorerFormBehaviorComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<PASCPathExplorerFormBehaviorComponent, "pasc-path-explorer-form-behavior", never, {}, { "closeForm": "closeForm"; }, never, never>;
}
