import { Story, Meta } from '@storybook/angular/types-6-0';
import { PASCNodeSearchComponent } from './pasc-node-search.component';
import { PASCNodeSearchModule } from './pasc-node-search.module';

export default {
  title: 'Molecule/PASC Node Search',
  component: PASCNodeSearchComponent,
  parameters: {
    module: PASCNodeSearchModule,
  },
} as Meta;

const Template: Story<PASCNodeSearchComponent> = (args: PASCNodeSearchModule) => ({
  props: args,
});

export const Hover = Template.bind({});
Hover.args = {
  nodes: [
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
  ],
};
