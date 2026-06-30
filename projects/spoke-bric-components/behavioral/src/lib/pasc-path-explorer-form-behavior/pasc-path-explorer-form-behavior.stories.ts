import { Meta, Story } from '@storybook/angular/types-6-0';
import { fixViewSelectSnapshotBug } from '../utils/view-select-snapshot-fix';
import { PASCPathExplorerFormBehaviorComponent } from './pasc-path-explorer-form-behavior.component';
import { PASCPathExplorerFormBehaviorModule } from './pasc-path-explorer-form-behavior.module';


fixViewSelectSnapshotBug(PASCPathExplorerFormBehaviorComponent);

export default {
  title: 'Behavioral/PASCPathExplorerFormBehaviorComponent',
  component: PASCPathExplorerFormBehaviorComponent,
  parameters: {
    module: PASCPathExplorerFormBehaviorModule,
  },
} as Meta;

const Template: Story<PASCPathExplorerFormBehaviorComponent> = (
  args: PASCPathExplorerFormBehaviorComponent
) => ({
  props: args,
});

export const Default = Template.bind({});
Default.args = {

};
