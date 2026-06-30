import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ButtonModule, LabelModule, MultiSelectListModule, NumericInputModule, SearchInputModule } from '@spoke-bric/components/atoms';
import { PASCOptimalPathFormComponent } from './pasc-optimal-path-form.component';
import { PASCNodeAndEdgeTypeSelectionFormModule } from '../pasc-node-and-edge-type-selection-form/pasc-node-and-edge-type-selection-form.module';


@NgModule({
  declarations: [
    PASCOptimalPathFormComponent
  ],
  imports: [
    CommonModule,
    SearchInputModule,
    MultiSelectListModule,
    PASCNodeAndEdgeTypeSelectionFormModule,
    LabelModule,
    MatIconModule,
    MatButtonModule,
    NumericInputModule,
    ButtonModule
  ],
  exports: [
    PASCOptimalPathFormComponent
  ]
})
export class PASCOptimalPathFormModule { }
