import { ViewChild } from '@angular/core';
import { ConnectedPosition } from '@angular/cdk/overlay';
import { ChangeDetectionStrategy, Component, EventEmitter, HostBinding, Input, Output } from '@angular/core';
import { Node } from '@spoke-bric/state';

/**
 * Node Name Header Component
 * @see [Wiki](https://github.com/cns-iu/spoke-bric/wiki/NodeNameHeader) for original specification.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'pasc-node-search',
  templateUrl: './pasc-node-search.component.html',
  styleUrls: ['./pasc-node-search.component.scss'],
})
export class PASCNodeSearchComponent {
  /** HTML Class Name */
  @HostBinding('class') readonly clsName = 'pasc-node-search';

  /** bric-node-search-input-autocomplete reference */
  @ViewChild('searchInput') searchInput: any;

  /**
   * nodes and properties in search input
   */
  @Input() nodes: Node[];

  /** Whether to show examples */
  @Input() withExamples: boolean = false;

  /** Emits the current search */
  @Output() readonly search = new EventEmitter<string>();

  /** Emits whe the use defaults button is clicked */
  @Output() readonly useDefaultsClick = new EventEmitter<Node>();

  /** Emits when the configure button is clicked */
  @Output() readonly configureClick = new EventEmitter<Node>();

  /** Emits when the close button is clicked */
  @Output() readonly closeClick = new EventEmitter<void>();

  /** The position strategies to use for the overlay placement. */
  readonly positions: ConnectedPosition[] = [
    {
      originX: 'end',
      originY: 'top',
      overlayX: 'start',
      overlayY: 'top',
    },
    {
      originX: 'end',
      originY: 'bottom',
      overlayX: 'start',
      overlayY: 'bottom',
    },
  ];

  /** Selected node */
  selectedNode?: Node;

  /** Whether or not the overlay is open with the hover content. */
  hoverOpen = false;

  /**
   * Handle search events from the input element
   *
   * @param search The search value
   */
  onSearch(search: unknown): void {
    if (typeof search === 'string') {
      this.selectedNode = undefined;
      this.search.emit(search);
    }
  }

  /**
   * Emit user search input
   *
   * @param search Search value
   */
  prefillSearch(search: string): void {
    this.searchInput.setSearchValue(search);
    this.onSearch(search);
  }
}
