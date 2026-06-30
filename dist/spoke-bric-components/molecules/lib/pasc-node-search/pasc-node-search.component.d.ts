import { ConnectedPosition } from '@angular/cdk/overlay';
import { EventEmitter } from '@angular/core';
import { Node } from '@spoke-bric/state';
import * as i0 from "@angular/core";
/**
 * Node Name Header Component
 * @see [Wiki](https://github.com/cns-iu/spoke-bric/wiki/NodeNameHeader) for original specification.
 */
export declare class PASCNodeSearchComponent {
    /** HTML Class Name */
    readonly clsName = "pasc-node-search";
    /** bric-node-search-input-autocomplete reference */
    searchInput: any;
    /**
     * nodes and properties in search input
     */
    nodes: Node[];
    /** Whether to show examples */
    withExamples: boolean;
    /** Emits the current search */
    readonly search: EventEmitter<string>;
    /** Emits whe the use defaults button is clicked */
    readonly useDefaultsClick: EventEmitter<Node>;
    /** Emits when the configure button is clicked */
    readonly configureClick: EventEmitter<Node>;
    /** Emits when the close button is clicked */
    readonly closeClick: EventEmitter<void>;
    /** The position strategies to use for the overlay placement. */
    readonly positions: ConnectedPosition[];
    /** Selected node */
    selectedNode?: Node;
    /** Whether or not the overlay is open with the hover content. */
    hoverOpen: boolean;
    /**
     * Handle search events from the input element
     *
     * @param search The search value
     */
    onSearch(search: unknown): void;
    /**
     * Emit user search input
     *
     * @param search Search value
     */
    prefillSearch(search: string): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<PASCNodeSearchComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<PASCNodeSearchComponent, "pasc-node-search", never, { "nodes": "nodes"; "withExamples": "withExamples"; }, { "search": "search"; "useDefaultsClick": "useDefaultsClick"; "configureClick": "configureClick"; "closeClick": "closeClick"; }, never, ["*"]>;
}
