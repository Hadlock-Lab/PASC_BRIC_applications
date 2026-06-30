import { Node } from '@spoke-bric/state';
import { Meta, Story } from '@storybook/angular/types-6-0';

import { PASCConfigureNeighborhoodComponent } from './pasc-configure-neighborhood.component';
import { PASCConfigureNeighborhoodModule } from './pasc-configure-neighborhood.module';

export default {
  title: 'Organism/PASCConfigureNeighborhood',
  component: PASCConfigureNeighborhoodComponent,
  parameters: {
    module: PASCConfigureNeighborhoodModule,
  },
} as Meta;

const Template: Story<PASCConfigureNeighborhoodComponent> = (args: PASCConfigureNeighborhoodComponent) => ({
  props: args,
});

const nodes: Node[] = [
  {
    type: 'Disease',
    identifier: '000',
    name: 'ABC',
    color: '#880E4F',
  },
  {
    type: 'Gene',
    identifier: '001',
    name: 'California',
    color: '#6A1B9A',
  },
  {
    type: 'Pathway',
    identifier: '002',
    name: 'Florida',
    color: '#F57C00',
  },
  {
    type: 'PharmacologicClass',
    identifier: '003',
    name: 'Texas',
    color: '#90CAF9',
  },
];

export const Default = Template.bind({});
Default.args = {
  nodes,
  defaultSettings: {
    autoCompleteNetwork: false,
    compoundMaxPhaseEnabled: false,
    compoundMaxPhase: 3,
    uniProtProteinSourceEnabled: false,
    trEmblEnabled: false,
    swissProtEnabled: false,
    selectedNodeList: [],
    selectedEdgeList: [],
    expressionLevelEnabled: false,
    leftControllerExpressionLevel: 38,
    rightControllerExpressionLevel: 100,
    compoundDiseasePhaseEnabled: false,
    compoundDiseasePhase: 3,
    geneDiseasesSourcesEnabled: false,
    textminingEnabled: false,
    knowledgeEnabled: false,
    experimentsEnabled: false,
    textminingZScoreEnabled: false,
    textminingZScore: 3,
    proteinConfidenceEnabled: false,
    proteinConfidence: 0.7,
    seapvalueCutoffEnabled: false,
    seapvalueCutoff: 1e-10,
  },
};
