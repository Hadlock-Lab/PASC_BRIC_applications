import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { PASCOptimalPathFormModule } from '@spoke-bric/components/molecules';
import { PASCPathExplorerFormBehaviorComponent } from './pasc-path-explorer-form-behavior.component';



@NgModule({
  declarations: [
    PASCPathExplorerFormBehaviorComponent
  ],
  imports: [
    CommonModule,
    PASCOptimalPathFormModule
  ],
  exports: [
    PASCPathExplorerFormBehaviorComponent
  ]
})
export class PASCPathExplorerFormBehaviorModule { }
