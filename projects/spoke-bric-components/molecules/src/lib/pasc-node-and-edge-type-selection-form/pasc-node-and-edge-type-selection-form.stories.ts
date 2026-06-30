/* eslint-disable @typescript-eslint/naming-convention */
import { Meta, Story } from '@storybook/angular/types-6-0';
import { NodeTypeItemList } from '../node-type-settings-form/node-type-settings-form.component';
import { PASCNodeAndEdgeTypeSelectionFormComponent } from './pasc-node-and-edge-type-selection-form.component';
import { PASCNodeAndEdgeTypeSelectionFormModule } from './pasc-node-and-edge-type-selection-form.module';


export default {
  title: 'Molecule/PASCNodeAndEdgeTypeSelectionForm',
  component: PASCNodeAndEdgeTypeSelectionFormComponent,
  parameters: {
    module: PASCNodeAndEdgeTypeSelectionFormModule
  }
} as Meta;

const Template: Story<PASCNodeAndEdgeTypeSelectionFormComponent> = (args: PASCNodeAndEdgeTypeSelectionFormComponent) => ({
  props: args,
});

const itemNodeTypeList: NodeTypeItemList[] = [{
  name: 'Anatomy',
  checkBoxSelected: true,
}, {
  name: 'AnatomyCellType',
  checkBoxSelected: false,
}, {
  name: 'BiologicalProcess',
  checkBoxSelected: false,
}, {
  name: 'CellType',
  checkBoxSelected: false,
}, {
  name: 'CellularComponent',
  checkBoxSelected: false,
}, {
  name: 'fff',
  checkBoxSelected: false,
}, {
  name: 'ggg',
  checkBoxSelected: false,
}];

const itemEdgeTypeList = [{
  id: 1,
  checkBoxSelected: true,
  fromNode: 'Anatomy',
  fromNodeIcon: 'album',
  fromNodeIconColor: '#338BFF',
  edge: 'CONTAINS',
  toNode: 'Anatomy',
  toNodeIcon: 'album',
  toNodeIconColor: '#538BFF',
  edgeType: 'ASSOCIATES_DaG'
}, {
  id: 2,
  checkBoxSelected: false,
  fromNode: 'Node 2',
  fromNodeIcon: 'album',
  fromNodeIconColor: '#338BFF',
  edge: 'DOWNREGULATES',
  toNode: 'Gene',
  toNodeIcon: 'album',
  toNodeIconColor: 'Green',
  edgeType: 'ASSOCIATES_DaG'
}, {
  id: 3,
  checkBoxSelected: false,
  fromNode: 'Node 3',
  fromNodeIcon: 'album',
  fromNodeIconColor: '#338BFF',
  edge: 'DOWNREGULATES',
  toNode: 'Gene',
  toNodeIcon: 'album',
  toNodeIconColor: 'Green',
  edgeType: 'ASSOCIATES_DaG'
}, {
  id: 4,
  checkBoxSelected: false,
  fromNode: 'Node 4',
  fromNodeIcon: 'album',
  fromNodeIconColor: '#338BFF',
  edge: 'DOWNREGULATES',
  toNode: 'Gene',
  toNodeIcon: 'album',
  toNodeIconColor: 'Green',
  edgeType: 'ASSOCIATES_DaG'
}, {
  id: 5,
  checkBoxSelected: false,
  fromNode: 'Node 5',
  fromNodeIcon: 'album',
  fromNodeIconColor: '#338BFF',
  edge: 'DOWNREGULATES',
  toNode: 'Gene',
  toNodeIcon: 'album',
  toNodeIconColor: 'Green',
  edgeType: 'ASSOCIATES_DaG'
}, {
  id: 6,
  checkBoxSelected: false,
  fromNode: 'Node 6',
  fromNodeIcon: 'album',
  fromNodeIconColor: '#338BFF',
  edge: 'DOWNREGULATES',
  toNode: 'Gene',
  toNodeIcon: 'album',
  toNodeIconColor: 'Green',
  edgeType: 'ASSOCIATES_DaG'
},
{
  id: 7,
  checkBoxSelected: false,
  fromNode: 'Node 7',
  fromNodeIcon: 'album',
  fromNodeIconColor: '#338BFF',
  edge: 'DOWNREGULATES',
  toNode: 'Gene',
  toNodeIcon: 'album',
  toNodeIconColor: 'Green',
  edgeType: 'ASSOCIATES_DaG'
}];
export const Default = Template.bind({});
Default.args = {
  //Node Type Selection Form
  itemNodeTypeList: itemNodeTypeList,
  //Edge Type Selection Form
  itemEdgeTypeList: itemEdgeTypeList
};
