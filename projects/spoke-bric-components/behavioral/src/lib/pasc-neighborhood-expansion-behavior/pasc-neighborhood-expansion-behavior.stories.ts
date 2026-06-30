import { Meta, Story } from '@storybook/angular/types-6-0';
import { fixViewSelectSnapshotBug } from '../utils/view-select-snapshot-fix';

import { PASCNeighborhoodExpansionBehaviorComponent } from './pasc-neighborhood-expansion-behavior.component';
import { PASCNeighborhoodExpansionBehaviorModule } from './pasc-neighborhood-expansion-behavior.module';


fixViewSelectSnapshotBug(PASCNeighborhoodExpansionBehaviorComponent);

export default {
  title: 'Behavioral/PASCNeighborhoodExpansionBehavior',
  component: PASCNeighborhoodExpansionBehaviorComponent,
  parameters: {
    module: PASCNeighborhoodExpansionBehaviorModule,
  }
} as Meta;

const Template: Story<PASCNeighborhoodExpansionBehaviorComponent> = (args: PASCNeighborhoodExpansionBehaviorComponent) => ({
  props: args,
});

export const Default = Template.bind({});
Default.args = {
};
