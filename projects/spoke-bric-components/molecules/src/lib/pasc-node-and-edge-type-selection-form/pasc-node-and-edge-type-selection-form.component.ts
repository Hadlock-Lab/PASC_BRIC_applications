import { ChangeDetectionStrategy, Component, EventEmitter, HostBinding, Input, Output } from '@angular/core';
import { MatTabChangeEvent } from '@angular/material/tabs';

import { EdgeTypeItemList } from '../edge-type-selection-form/edge-type-selection-form.component';
import { NodeTypeItemList } from '../node-type-settings-form/node-type-settings-form.component';

/**
 * Node And Edge Type Selection Form
 * @see [Wiki](https://github.com/cns-iu/spoke-bric/wiki/NodeAndEdgeTypeSelectionForm) for original specification.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'pasc-node-and-edge-type-selection-form',
  templateUrl: './pasc-node-and-edge-type-selection-form.component.html',
  styleUrls: ['./pasc-node-and-edge-type-selection-form.component.scss']
})
export class PASCNodeAndEdgeTypeSelectionFormComponent {

  /** HTML Class Name */
  @HostBinding('class') readonly clsName = 'pasc-node-and-edge-type-selection-form';

  /**
  * Input of option list component
  */
  @Input() itemNodeTypeList: NodeTypeItemList[];

  /** Input Item List */
  @Input() itemEdgeTypeList: EdgeTypeItemList[] = [];

  /**
   * Output  of option list component
   */
  @Output() readonly filteredNodeList = new EventEmitter<NodeTypeItemList[]>();

  /** Outputs the list of edges after filtering */
  @Output() readonly filteredEdgeList = new EventEmitter<EdgeTypeItemList[]>();

  /** Outputs the find path click */
  @Output() readonly tabChange = new EventEmitter<MatTabChangeEvent>();
}
