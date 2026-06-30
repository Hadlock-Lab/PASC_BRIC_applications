import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { PASCNeighborhoodExpansionBehaviorComponent } from './pasc-neighborhood-expansion-behavior.component';
import { PASCConfigureNeighborhoodModule } from '@spoke-bric/components/organisms';


@NgModule({
  imports: [
    CommonModule,
    PASCConfigureNeighborhoodModule
  ],
  declarations: [PASCNeighborhoodExpansionBehaviorComponent],
  exports: [PASCNeighborhoodExpansionBehaviorComponent]
})
export class PASCNeighborhoodExpansionBehaviorModule { }
