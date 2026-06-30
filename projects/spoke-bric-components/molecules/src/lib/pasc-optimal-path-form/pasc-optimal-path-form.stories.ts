import { MultiSelectListItem } from '@spoke-bric/components/atoms';
import { Meta, Story } from '@storybook/angular/types-6-0';
import { EdgeTypeItemList } from '../edge-type-selection-form/edge-type-selection-form.component';
import { NodeTypeItemList } from '../node-type-settings-form/node-type-settings-form.component';
import { PASCOptimalPathFormComponent } from './pasc-optimal-path-form.component';
import { PASCOptimalPathFormModule } from './pasc-optimal-path-form.module';

export default {
  title: 'Molecule/PASCOptimalPathFormComponent',
  component: PASCOptimalPathFormComponent,
  parameters: {
    module: PASCOptimalPathFormModule,
  },
} as Meta;

const Template: Story<PASCOptimalPathFormComponent> = (
  args: PASCOptimalPathFormComponent
) => ({
  props: args,
});

const startNodeList: MultiSelectListItem[] = [
  {
    type: 'Disease',
    name: 'ABC',
    color: '#880E4F'
  },
  {
    type: 'Gene',
    name: 'California',
    color: '#6A1B9A'
  },
  {
    type: 'Pathway',
    name: 'Florida',
    color: '#F57C00'
  },
  {
    type: 'Pharmacologic',
    name: 'Texas',
    color: '#90CAF9'
  },
];

const endNodeList: MultiSelectListItem[] = [
  {
    type: 'Disease',
    name: 'ABC',
    color: '#880E4F'
  },
  {
    type: 'Gene',
    name: 'California',
    color: '#6A1B9A'
  },
  {
    type: 'Pathway',
    name: 'Florida',
    color: '#F57C00'
  },
  {
    type: 'Pharmacologic',
    name: 'Texas',
    color: '#90CAF9'
  },
];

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

const itemEdgeTypeList: EdgeTypeItemList[] = [{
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
  placeholderStartNode: 'Starting Node',
  placeholderEndNode: 'Ending Node',
  startNodeList,
  endNodeList,
  searchValueStartNode: '',
  searchValueEndNode: '',
  //Node Type Selection Form
  itemNodeTypeList,
  maxNoOfOutputNodes: 123,
  maxPathLength: 123,
  maxNoOfOutputNodesPlaceHolderText: 'Please enter value',
  maxPathLengthPlaceHolderText: 'Please enter value',

  //Edge Type Selection Form
  itemEdgeTypeList: itemEdgeTypeList,
};
