import { ChangeDetectionStrategy, Component, EventEmitter, HostBinding, Input, Output } from '@angular/core';


/**
 * Button component, with styling and outputs for common events.
 * Link to Wiki: https://github.com/cns-iu/spoke-bric/wiki/Button
 */
@Component({
  selector: 'pasc-button',
  templateUrl: './pasc-button-atom.component.html',
  styleUrls: ['./pasc-button-atom.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PASCButtonComponent {
  /** HTML class name */
  @HostBinding('class') readonly clsName = 'pasc-button';

  /**
   * type - determines the kind of button the user can select
   */
  @Input() type: 'primary' | 'secondary' = 'primary';

  /**
   * text label of the button
   */
  @Input() text: string;

  /**
   * disabled attribute of the button
   */
  @Input() disabled?: boolean;

  /**
   * Emits when the button is clicked
   */
  @Output() readonly buttonClick = new EventEmitter<void>();
}
