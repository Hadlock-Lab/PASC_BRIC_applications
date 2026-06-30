import { ChangeDetectionStrategy, Component, EventEmitter, HostBinding, Input, Output } from '@angular/core';
import { MultiSelectListItem } from '@spoke-bric/components/atoms';

import { EdgeTypeItemList } from '../edge-type-selection-form/edge-type-selection-form.component';
import { NodeTypeItemList } from '../node-type-settings-form/node-type-settings-form.component';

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
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'pasc-optimal-path-form',
  templateUrl: './pasc-optimal-path-form.component.html',
  styleUrls: ['./pasc-optimal-path-form.component.scss'],
})
export class PASCOptimalPathFormComponent {
  /**
   * Host binding of option list component
   */
  @HostBinding('class') readonly clsName = 'pasc-optimal-path-form';

  /** Placeholder displayed when no value is entered */
  @Input() placeholderStartNode: string;

  /** Placeholder displayed when no value is entered */
  @Input() placeholderEndNode: string;

  /**
   * Input values for left multi select list  of optimal path form component
   */
  @Input() startNodeList: MultiSelectListItem[];

  /**
   * Input values for right multi select list  of optimal path form component
   */
  @Input() endNodeList: MultiSelectListItem[];

  /**
   * Input values for start node search input of optimal path form component
   */
  @Input() searchValueStartNode = '';

  /**
   * Input values for end node search input  of optimal path form component
   */
  @Input() searchValueEndNode = '';

  /**
   * Input of option list component
   */
  @Input() itemNodeTypeList: NodeTypeItemList[];

  /**
   * Max Number of Output Nodes value to display.
   */
  @Input() maxNoOfOutputNodes?: number = 300;

  /**
   * Max path length value to display.
   */
  @Input() maxPathLength?: number = 3;

  /**
   * Max Number of Output Nodes Placeholder to be displayed.
   */
  @Input() maxNoOfOutputNodesPlaceHolderText!: string;

  /**
   * Max path length Placeholder to be displayed.
   */
  @Input() maxPathLengthPlaceHolderText!: string;

  /** Input Item List */
  @Input() itemEdgeTypeList: EdgeTypeItemList[] = [];

  /** Whether to show examples */
  @Input() withExamples: boolean = false;

  /**
   * find path button click selection emit event
   */
  @Output() readonly findButtonClick = new EventEmitter<PASCOptimalPathForm>();

  /**
   * Output searchStartNode of optimal path form component
   */
  @Output() readonly searchStartNode = new EventEmitter<string>();

  /**
   * Output searchEndNode  of optimal path form component
   */
  @Output() readonly searchEndNode = new EventEmitter<string>();

  /** Emits when the form is closed */
  @Output() readonly closeForm = new EventEmitter();

  /** Emits when the selected start nodes change */
  @Output() readonly selectedStartNodesChange = new EventEmitter<MultiSelectListItem[]>();

  /** Emits when the selected end nodes change */
  @Output() readonly selectedEndNodesChange = new EventEmitter<MultiSelectListItem[]>();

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
  selectedOptionsStartNodes: MultiSelectListItem[] = [];

  /**
   * Selected options end nodes of optimal path form component
   */
  selectedOptionsEndNodes: MultiSelectListItem[] = [];

  /**
   * isTab Node or Edge Flag
   */
  isTabNodes = true;

  /**
   * Sets selected start nodes
   * @param event Nodes selected
   */
  selectedStartNodesChanged(event: MultiSelectListItem[]): void {
    this.selectedStartNodesChange.emit(event);
    this.selectedOptionsStartNodes = event;
  }

  /**
   * Sets selected end nodes
   * @param event Nodes selected
   */
  selectedEndNodesChanged(event: MultiSelectListItem[]): void {
    this.selectedEndNodesChange.emit(event);
    this.selectedOptionsEndNodes = event;
  }

  /**
   * Finds path
   */
  findPath() {
    const optimalPathForm = {
      maxNoOfOutputNodes: this.maxNoOfOutputNodes,
      maxPathLength: this.maxPathLength,
      filteredNodeList: this.filteredNodeList,
      filteredEdgeList: this.filteredEdgeList,
      selectedOptionsStartNodes: this.selectedOptionsStartNodes.map((item) => item.name),
      selectedOptionsEndNodes: this.selectedOptionsEndNodes.map((item) => item.name),
    };
    this.findButtonClick.emit(optimalPathForm);
  }

  /**
   * Emit user search input and activate search
   * 
   * @param searchId Search ID
   */
  prefillSearch(searchId: '1' | '2' | '3') {
    this.searchValueStartNode = 'long covid';
    let endNode: string;
    let nodeTypes: string[];
    let edgeTypes: string[];
  
    switch (searchId) {
      case '1':
        endNode = 'covid-19';
        nodeTypes = ['Symptom', 'Disease'];
        edgeTypes = ['PRESENTS_DpS'];
        break;
      case '2':
        endNode = 'tryptophan';
        nodeTypes = ['Protein', 'Disease'];
        edgeTypes = ['BINDS_CbP', 'DECREASEDIN_PdD', 'INTERACTS_PiP'];
        break;
      case '3':
        endNode = 'serotonin';
        nodeTypes = ['Protein', 'Disease'];
        edgeTypes = ['BINDS_CbP', 'DECREASEDIN_PdD', 'INTERACTS_PiP'];
        break;
    }
  
    this.searchValueEndNode = endNode;
    this.updateNodeTypeList(nodeTypes);
    this.updateEdgeTypeList(edgeTypes);
  
    this.searchStartNode.emit(this.searchValueStartNode);
    this.searchEndNode.emit(this.searchValueEndNode);
  }
  
  private updateNodeTypeList(nodeTypes: string[]) {
    this.itemNodeTypeList = this.itemNodeTypeList.reduce((acc, item) => {
      acc.push({ ...item, checkBoxSelected: nodeTypes.includes(item.name) });
      return acc;
    }, [] as NodeTypeItemList[]);
    this.filteredNodeList = this.itemNodeTypeList;
  }
  
  private updateEdgeTypeList(edgeTypes: string[]) {
    this.itemEdgeTypeList = this.itemEdgeTypeList.reduce((acc, item) => {
      acc.push({ ...item, checkBoxSelected: edgeTypes.includes(item.edge) });
      return acc;
    }, [] as EdgeTypeItemList[]);
    this.filteredEdgeList = this.itemEdgeTypeList;
  }
}
