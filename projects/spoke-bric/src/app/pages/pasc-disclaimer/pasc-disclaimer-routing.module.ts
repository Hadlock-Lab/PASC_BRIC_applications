import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PASCDisclaimerComponent } from './pasc-disclaimer.component';

const routes: Routes = [{ path: '', component: PASCDisclaimerComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PASCDisclaimerRoutingModule { }
