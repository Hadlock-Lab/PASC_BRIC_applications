import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';

import { PASCButtonComponent } from './pasc-button-atom.component';


@NgModule({
  imports: [
    CommonModule,

    MatButtonModule,
    MatFormFieldModule
  ],
  declarations: [PASCButtonComponent],
  exports: [PASCButtonComponent]
})
export class PASCButtonModule { }
