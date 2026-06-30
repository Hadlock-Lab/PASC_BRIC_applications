import { Meta, Story } from '@storybook/angular/types-6-0';

import { PASCDisclaimerPageComponent } from './pasc-disclaimer-page.component';
import { PASCDisclaimerPageModule } from './pasc-disclaimer-page.module';


export default {
  title: 'Page/PASCDisclaimerPage',
  component: PASCDisclaimerPageComponent,
  parameters: {
    module: PASCDisclaimerPageModule,
  }
} as Meta;

const Template: Story<PASCDisclaimerPageComponent> = args => ({
  props: args,
  styles: [
    `
      .pasc-disclaimer-page {
        width: 1000px;
        height: 500px;
      }
    `]
});


export const Default = Template.bind({});
Default.args = {
};
