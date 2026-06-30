import { EventEmitter } from '@angular/core';
import { MatTabChangeEvent } from '@angular/material/tabs';
import { EdgeTypeItemList } from '../edge-type-selection-form/edge-type-selection-form.component';
import { NodeTypeItemList } from '../node-type-settings-form/node-type-settings-form.component';
import * as i0 from "@angular/core";
/**
 * Node And Edge Type Selection Form
 * @see [Wiki](https://github.com/cns-iu/spoke-bric/wiki/NodeAndEdgeTypeSelectionForm) for original specification.
 */
export declare class PASCNodeAndEdgeTypeSelectionFormComponent {
    /** HTML Class Name */
    readonly clsName = "pasc-node-and-edge-type-selection-form";
    /**
    * Input of option list component
    */
    itemNodeTypeList: NodeTypeItemList[];
    /** Input Item List */
    itemEdgeTypeList: EdgeTypeItemList[];
    /**
     * Output  of option list component
     */
    readonly filteredNodeList: EventEmitter<NodeTypeItemList[]>;
    /** Outputs the list of edges after filtering */
    readonly filteredEdgeList: EventEmitter<EdgeTypeItemList[]>;
    /** Outputs the find path click */
    readonly tabChange: EventEmitter<MatTabChangeEvent>;
    static ɵfac: i0.ɵɵFactoryDeclaration<PASCNodeAndEdgeTypeSelectionFormComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<PASCNodeAndEdgeTypeSelectionFormComponent, "pasc-node-and-edge-type-selection-form", never, { "itemNodeTypeList": "itemNodeTypeList"; "itemEdgeTypeList": "itemEdgeTypeList"; }, { "filteredNodeList": "filteredNodeList"; "filteredEdgeList": "filteredEdgeList"; "tabChange": "tabChange"; }, never, never>;
}
