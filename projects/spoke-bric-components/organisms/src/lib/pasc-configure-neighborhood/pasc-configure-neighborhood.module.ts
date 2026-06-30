import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PASCConfigureNeighborhoodComponent } from './pasc-configure-neighborhood.component';
import { ButtonModule, LabelModule } from '@spoke-bric/components/atoms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { FormStepperModule, NodeAndEdgeTypeSelectionFormModule, ShowNeighborhoodsModule, PASCNodeSearchModule, AttributesFilterFormModule } from '@spoke-bric/components/molecules';
import { MatDividerModule } from '@angular/material/divider';
import { OverlayModule } from '@angular/cdk/overlay';


@NgModule({
  declarations: [
    PASCConfigureNeighborhoodComponent
  ],
  imports: [
    CommonModule,
    LabelModule,
    MatButtonModule,
    MatIconModule,
    FormStepperModule,
    ButtonModule,
    NodeAndEdgeTypeSelectionFormModule,
    ShowNeighborhoodsModule,
    PASCNodeSearchModule,
    MatDividerModule,
    AttributesFilterFormModule,
    OverlayModule
  ],
  exports: [
    PASCConfigureNeighborhoodComponent
  ]
})
export class PASCConfigureNeighborhoodModule { }
