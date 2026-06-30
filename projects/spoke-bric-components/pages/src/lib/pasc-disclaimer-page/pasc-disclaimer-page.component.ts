import { ChangeDetectionStrategy, Component, HostBinding } from '@angular/core';

/**
 * PASC Disclaimer Page Component
 */
@Component({
  selector: 'pasc-disclaimer-page',
  templateUrl: './pasc-disclaimer-page.component.html',
  styleUrls: ['./pasc-disclaimer-page.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PASCDisclaimerPageComponent {
  /** HTML Class Name */
  @HostBinding('class') readonly clsName = 'pasc-disclaimer-page';

  /**
   * Main logo displayed in center of the page
   */
  logo: string;

  /**
   * Logo displayed in the top left corner
   */
  headerLogo: string;


  /** Text under the logo */
  text = 'Your Biomedical Researcher’s Intellectual Companion';

  constructor() { }
}
