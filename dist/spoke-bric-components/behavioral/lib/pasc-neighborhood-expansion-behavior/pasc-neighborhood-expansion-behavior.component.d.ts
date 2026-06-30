import { DoCheck, EventEmitter } from '@angular/core';
import { EdgeTypeItemList, NodeTypeItemList } from '@spoke-bric/components/molecules';
import { ConfigureNeighborhoodSettingsChange } from '@spoke-bric/components/organisms';
import { NodeEdgeDefaultSettings } from '@spoke-bric/services';
import { ConfigureNeighborhoodSettings, Node } from '@spoke-bric/state';
import { PASCNodeSearch } from '../pasc-path-explorer-form-behavior/pasc-path-explorer-form-behavior.component';
import * as i0 from "@angular/core";
/**
 * Neighborhood Explorer Copy behavioral component
 */
export declare class PASCNeighborhoodExpansionBehaviorComponent implements DoCheck {
    /** HTML Class Name */
    readonly clsName = "pasc-neighborhood-expansion-behavior";
    /** Emits when closing the form */
    readonly closeForm: EventEmitter<any>;
    /** Default settings */
    globalDefaultSettings: NodeEdgeDefaultSettings;
    /** Query node search results */
    queryNodeSearch: (id: string, search: string) => PASCNodeSearch[];
    /** Current search */
    search: string;
    /** Current search results */
    searchNodes: Node[];
    /** Node types 1 */
    nodeList1: NodeTypeItemList[];
    /** Edge types 1 */
    edgeList1: EdgeTypeItemList[];
    /** Node types 2 */
    nodeList2: NodeTypeItemList[];
    /** Edge types 2 */
    edgeList2: EdgeTypeItemList[];
    /** Current settings */
    settings: ConfigureNeighborhoodSettings;
    /** Gets local default settings if not null otherwise get global default settings */
    get defaultSettings(): NodeEdgeDefaultSettings;
    /** Sets local default settings */
    set defaultSettings(settings: NodeEdgeDefaultSettings);
    /** Additional handlers during setting change */
    private readonly updateHandlers;
    /** Last seen query function */
    private previousQueryNodeSearch?;
    /** Per explorer default settings */
    private localDefaultSettings?;
    /** Check if new search results are available */
    ngDoCheck(): void;
    /**
     * Perform a search
     *
     * @param search New search
     * @returns Search action
     */
    doSearch(search: string): unknown;
    /**
     * Updates the value of a single setting
     *
     * @param update Updated setting and new value
     */
    updateSetting([key, value]: ConfigureNeighborhoodSettingsChange): void;
    /**
     * Submits and closes the form
     *
     * @returns Submit action
     */
    submit(): unknown;
    /**
     * Resets and closes the form
     */
    close(): void;
    /**
     * Resets all form settings
     */
    reset(): void;
    /**
     * Actions to take when use neighborhood defaults selected
     * @param event Node selected
     */
    defaultClick(event: Node): void;
    /**
     * Updates the search results
     */
    private updateSearchNodes;
    /**
     * Combines the settings with the defaults
     *
     * @returns Settings with defaults applied
     */
    private getCombinedSettings;
    /**
     * Updates node and edge lists based on selected node
     *
     * @param node Selected node
     */
    private updateFirstNeighborhood;
    /**
     * Updates node and edge lists based on first set of selected nodes
     *
     * @param nodes Selected nodes
     */
    private updateSecondNeighborhood;
    /**
     * Filters nodes and edges to only include specified types
     *
     * @param types Types to include
     * @returns Filtered nodes and edges
     */
    private filterNodesAndEdges;
    static ɵfac: i0.ɵɵFactoryDeclaration<PASCNeighborhoodExpansionBehaviorComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<PASCNeighborhoodExpansionBehaviorComponent, "pasc-neighborhood-expansion-behavior", never, {}, { "closeForm": "closeForm"; }, never, never>;
}
