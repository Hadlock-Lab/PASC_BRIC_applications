import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { AboutIconModule, ImageLinkModule, LabelModule } from '@spoke-bric/components/atoms';
import {
  AccountSelectorBehaviorModule,
  CookieNoticeBehaviorModule,
  LoginBehaviorModule,
} from '@spoke-bric/components/behavioral';
import { PageHeaderModule } from '@spoke-bric/components/organisms';

import { PASCDisclaimerPageComponent } from './pasc-disclaimer-page.component';



@NgModule({
  declarations: [
    PASCDisclaimerPageComponent
  ],
  imports: [
    CommonModule,

    AccountSelectorBehaviorModule,
    CookieNoticeBehaviorModule,

    PageHeaderModule,
    ImageLinkModule,
    LabelModule,
    AboutIconModule,
    LoginBehaviorModule
  ],
  exports: [
    PASCDisclaimerPageComponent
  ]
})
export class PASCDisclaimerPageModule { }
