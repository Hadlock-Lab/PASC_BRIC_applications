import { EventEmitter } from '@angular/core';
import { EdgeTypeItemList, NodeTypeItemList, Step } from '@spoke-bric/components/molecules';
import { ConfigureNeighborhoodSettings, Node } from '@spoke-bric/state';
import { NodeEdgeDefaultSettings } from '@spoke-bric/services';
import { ConnectedPosition } from '@angular/cdk/overlay';
import * as i0 from "@angular/core";
/** Type of single setting changes */
export declare type PASCConfigureNeighborhoodSettingsChange = {
    [K in keyof ConfigureNeighborhoodSettings]-?: [K, ConfigureNeighborhoodSettings[K]];
}[keyof ConfigureNeighborhoodSettings];
/**
 * Configure Neighborhood component
 * Link to wiki: https://docs.google.com/presentation/d/1dpd9e5sgCoJRiE53CMST5ASBPDgHdb8dnQMu2GcUJS4/edit#slide=id.g13ee5438d4f_0_18
 */
export declare class PASCConfigureNeighborhoodComponent {
    /** HTML class */
    readonly clsName = "pasc-configure-neighborhood";
    /** Whether the component needs to be sized */
    get sized(): boolean;
    /** Nodes */
    nodes: Node[];
    /** Node types 1 */
    nodeList1: NodeTypeItemList[];
    /** Edge types 1 */
    edgeList1: EdgeTypeItemList[];
    /** Node types 2 */
    nodeList2: NodeTypeItemList[];
    /** Edge types 2 */
    edgeList2: EdgeTypeItemList[];
    /** Settings */
    settings: ConfigureNeighborhoodSettings;
    /** Default Settings for components for Attribute Filter Form*/
    defaultSettings: NodeEdgeDefaultSettings;
    /** Whether to show examples */
    withExamples: boolean;
    /** Emits on search */
    readonly search: EventEmitter<string>;
    /** Emits on setting change */
    readonly settingChange: EventEmitter<PASCConfigureNeighborhoodSettingsChange>;
    /** Emits on close button click */
    readonly closeForm: EventEmitter<void>;
    /** Emits when submit button click */
    readonly submitForm: EventEmitter<void>;
    /** Save the states of components for Attribute Filter Form */
    readonly defaultSettingsChange: EventEmitter<NodeEdgeDefaultSettings>;
    /** Emitted when the clear icon is clicked on Attribute Filter Form*/
    readonly clearIconClickAttributeFilterForm: EventEmitter<void>;
    /** Emits when neighborhoods default button clicked */
    readonly defaultsClick: EventEmitter<Node>;
    /** Current step index (Note -1 is the first value which simplifies step indexing) */
    currentIndex: number;
    /** Form stepper steps */
    steps: Step[];
    /** Node & edge default settings panel opened/closed */
    defaultSettingsPanelOpen: boolean;
    /** Positions for overlay  */
    readonly POSITION: ConnectedPosition[];
    /** Header sub label */
    get headerSubLabel(): string;
    /** Help label */
    get helpLabel(): string;
    /**
     * Gets default settings panel icon
     */
    get defaultSettingsPanelIcon(): string;
    /**
     * Goto a step in the form
     * Resets 2nd filters when going back to 1st filters step
     *
     * @param index New step
     */
    gotoStep(index: number): void;
    /**
     * Tries to submit the form
     */
    submit(): void;
    /**
     * Closes and resets the form
     */
    close(): void;
    /**
     * Toggles default settings panel
     */
    toggleDefaultSettingsPanel(): void;
    /**
     * Resets the form to initial state
     */
    reset(): void;
    /**
     * Updates a step with new values
     *
     * @param step Step to update
     * @param status New status
     * @param interactive Whether the step is interactive
     */
    private updateStep;
    /**
     * Gets the range of steps to update with a new status
     *
     * @param index New index after update
     * @returns A tuple consisting of from index, to index (exclusive), and new status
     */
    private getUpdateRange;
    static ɵfac: i0.ɵɵFactoryDeclaration<PASCConfigureNeighborhoodComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<PASCConfigureNeighborhoodComponent, "pasc-configure-neighborhood", never, { "nodes": "nodes"; "nodeList1": "nodeList1"; "edgeList1": "edgeList1"; "nodeList2": "nodeList2"; "edgeList2": "edgeList2"; "settings": "settings"; "defaultSettings": "defaultSettings"; "withExamples": "withExamples"; }, { "search": "search"; "settingChange": "settingChange"; "closeForm": "closeForm"; "submitForm": "submitForm"; "defaultSettingsChange": "defaultSettingsChange"; "clearIconClickAttributeFilterForm": "clearIconClickAttributeFilterForm"; "defaultsClick": "defaultsClick"; }, never, never>;
}
