import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { PASCDisclaimerPageModule } from '@spoke-bric/components/pages';

import { PASCDisclaimerRoutingModule } from './pasc-disclaimer-routing.module';
import { PASCDisclaimerComponent } from './pasc-disclaimer.component';


@NgModule({
  imports: [
    CommonModule,

    PASCDisclaimerPageModule,

    PASCDisclaimerRoutingModule
  ],
  declarations: [PASCDisclaimerComponent],
})
export class PASCDisclaimerModule { }
