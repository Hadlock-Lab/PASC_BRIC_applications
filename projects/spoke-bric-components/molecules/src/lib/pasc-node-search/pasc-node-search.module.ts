import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PASCNodeSearchComponent } from './pasc-node-search.component';
import { NodeSearchInputAutoCompleteModule, IconButtonModule, LabelModule, PASCButtonModule } from '@spoke-bric/components/atoms';
import { MatCardModule } from '@angular/material/card';
import { OverlayModule } from '@angular/cdk/overlay';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@NgModule({
  declarations: [PASCNodeSearchComponent],
  imports: [
    CommonModule,
    NodeSearchInputAutoCompleteModule,
    MatCardModule,
    PASCButtonModule,
    OverlayModule,
    IconButtonModule,
    LabelModule,
    MatIconModule,
    MatButtonModule
  ],
  exports: [PASCNodeSearchComponent],
})
export class PASCNodeSearchModule {}
