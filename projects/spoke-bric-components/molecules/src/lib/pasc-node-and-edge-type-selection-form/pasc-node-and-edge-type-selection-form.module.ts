import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { ButtonModule, NumericInputModule } from '@spoke-bric/components/atoms';
import { EdgeTypeSelectionFormModule } from '../edge-type-selection-form/edge-type-selection-form.module';
import { NodeTypeSelectionFormModule } from '../node-type-selection-form/node-type-selection-form.module';
import { NodeTypeSettingsFormModule } from '../node-type-settings-form/node-type-settings-form.module';
import { PASCNodeAndEdgeTypeSelectionFormComponent } from './pasc-node-and-edge-type-selection-form.component';



@NgModule({
  declarations: [
    PASCNodeAndEdgeTypeSelectionFormComponent
  ],
  imports: [
    CommonModule,
    MatTabsModule,
    NodeTypeSelectionFormModule,
    EdgeTypeSelectionFormModule,
    NodeTypeSettingsFormModule,
    NumericInputModule,
    ButtonModule,
    MatIconModule
  ],
  exports: [
    PASCNodeAndEdgeTypeSelectionFormComponent
  ]
})
export class PASCNodeAndEdgeTypeSelectionFormModule { }
