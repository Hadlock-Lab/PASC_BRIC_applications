import { Meta, Story } from '@storybook/angular';

import { PASCButtonComponent } from './pasc-button-atom.component';
import { PASCButtonModule } from './pasc-button-atom.module';


export default {
  title: 'Atom/PASCButton',
  component: PASCButtonComponent,
  parameters: {
    module: PASCButtonModule
  }
} as Meta;


const Template: Story<PASCButtonComponent> = args => ({ props: args });

export const Primary = Template.bind({});
Primary.args = {
  text: 'DEFAULT',
};

export const Secondary = Template.bind({});
Secondary.args = {
  type: 'secondary',
  text: 'Secondary type button'
};
