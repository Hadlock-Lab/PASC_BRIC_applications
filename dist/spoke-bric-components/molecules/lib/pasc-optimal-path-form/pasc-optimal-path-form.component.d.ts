import { EventEmitter } from '@angular/core';
import { MultiSelectListItem } from '@spoke-bric/components/atoms';
import { EdgeTypeItemList } from '../edge-type-selection-form/edge-type-selection-form.component';
import { NodeTypeItemList } from '../node-type-settings-form/node-type-settings-form.component';
import * as i0 from "@angular/core";
/**
 * Optimal path form
 */
export interface PASCOptimalPathForm {
    /**
     * Max no of output nodes output of optimal path form
     */
    maxNoOfOutputNodes?: number;
    /**
     * Max path length output of optimal path form
     */
    maxPathLength?: number;
    /**
     * Filtered node list of optimal path form
     */
    filteredNodeList: NodeTypeItemList[];
    /**
     * Filtered edge list of optimal path form
     */
    filteredEdgeList: EdgeTypeItemList[];
    /**
     * Selected options start nodes of optimal path form
     */
    selectedOptionsStartNodes: string[];
    /**
     * Selected options end nodes of optimal path form
     */
    selectedOptionsEndNodes: string[];
}
/**
 * PASC Optimal Path Form Component
 * @see [Wiki](https://github.com/cns-iu/spoke-bric/wiki/OptimalPathForm) for original specification.
 */
export declare class PASCOptimalPathFormComponent {
    /**
     * Host binding of option list component
     */
    readonly clsName = "pasc-optimal-path-form";
    /** Placeholder displayed when no value is entered */
    placeholderStartNode: string;
    /** Placeholder displayed when no value is entered */
    placeholderEndNode: string;
    /**
     * Input values for left multi select list  of optimal path form component
     */
    startNodeList: MultiSelectListItem[];
    /**
     * Input values for right multi select list  of optimal path form component
     */
    endNodeList: MultiSelectListItem[];
    /**
     * Input values for start node search input of optimal path form component
     */
    searchValueStartNode: string;
    /**
     * Input values for end node search input  of optimal path form component
     */
    searchValueEndNode: string;
    /**
     * Input of option list component
     */
    itemNodeTypeList: NodeTypeItemList[];
    /**
     * Max Number of Output Nodes value to display.
     */
    maxNoOfOutputNodes?: number;
    /**
     * Max path length value to display.
     */
    maxPathLength?: number;
    /**
     * Max Number of Output Nodes Placeholder to be displayed.
     */
    maxNoOfOutputNodesPlaceHolderText: string;
    /**
     * Max path length Placeholder to be displayed.
     */
    maxPathLengthPlaceHolderText: string;
    /** Input Item List */
    itemEdgeTypeList: EdgeTypeItemList[];
    /** Whether to show examples */
    withExamples: boolean;
    /**
     * find path button click selection emit event
     */
    readonly findButtonClick: EventEmitter<PASCOptimalPathForm>;
    /**
     * Output searchStartNode of optimal path form component
     */
    readonly searchStartNode: EventEmitter<string>;
    /**
     * Output searchEndNode  of optimal path form component
     */
    readonly searchEndNode: EventEmitter<string>;
    /** Emits when the form is closed */
    readonly closeForm: EventEmitter<any>;
    /** Emits when the selected start nodes change */
    readonly selectedStartNodesChange: EventEmitter<MultiSelectListItem[]>;
    /** Emits when the selected end nodes change */
    readonly selectedEndNodesChange: EventEmitter<MultiSelectListItem[]>;
    /**
     * Filtered node list of optimal path form component
     */
    filteredNodeList: NodeTypeItemList[];
    /**
     * Filtered edge list of optimal path form component
     */
    filteredEdgeList: EdgeTypeItemList[];
    /**
     * Selected options start nodes of optimal path form component
     */
    selectedOptionsStartNodes: MultiSelectListItem[];
    /**
     * Selected options end nodes of optimal path form component
     */
    selectedOptionsEndNodes: MultiSelectListItem[];
    /**
     * isTab Node or Edge Flag
     */
    isTabNodes: boolean;
    /**
     * Sets selected start nodes
     * @param event Nodes selected
     */
    selectedStartNodesChanged(event: MultiSelectListItem[]): void;
    /**
     * Sets selected end nodes
     * @param event Nodes selected
     */
    selectedEndNodesChanged(event: MultiSelectListItem[]): void;
    /**
     * Finds path
     */
    findPath(): void;
    /**
     * Emit user search input and activate search
     *
     * @param searchId Search ID
     */
    prefillSearch(searchId: '1' | '2' | '3'): void;
    private updateNodeTypeList;
    private updateEdgeTypeList;
    static ɵfac: i0.ɵɵFactoryDeclaration<PASCOptimalPathFormComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<PASCOptimalPathFormComponent, "pasc-optimal-path-form", never, { "placeholderStartNode": "placeholderStartNode"; "placeholderEndNode": "placeholderEndNode"; "startNodeList": "startNodeList"; "endNodeList": "endNodeList"; "searchValueStartNode": "searchValueStartNode"; "searchValueEndNode": "searchValueEndNode"; "itemNodeTypeList": "itemNodeTypeList"; "maxNoOfOutputNodes": "maxNoOfOutputNodes"; "maxPathLength": "maxPathLength"; "maxNoOfOutputNodesPlaceHolderText": "maxNoOfOutputNodesPlaceHolderText"; "maxPathLengthPlaceHolderText": "maxPathLengthPlaceHolderText"; "itemEdgeTypeList": "itemEdgeTypeList"; "withExamples": "withExamples"; }, { "findButtonClick": "findButtonClick"; "searchStartNode": "searchStartNode"; "searchEndNode": "searchEndNode"; "closeForm": "closeForm"; "selectedStartNodesChange": "selectedStartNodesChange"; "selectedEndNodesChange": "selectedEndNodesChange"; }, never, never>;
}
