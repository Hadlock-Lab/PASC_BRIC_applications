import { ChangeDetectionStrategy, Component, EventEmitter, HostBinding, Input, Output } from '@angular/core';
import { EdgeTypeItemList, NeighborStatus, NodeTypeItemList, Step } from '@spoke-bric/components/molecules';
import { ConfigureNeighborhoodSettings, Node } from '@spoke-bric/state';
import { Draft, produce } from 'immer';
import { NodeEdgeDefaultSettings } from '@spoke-bric/services';
import { ConnectedPosition } from '@angular/cdk/overlay';

/** Type of single setting changes */
export type PASCConfigureNeighborhoodSettingsChange = {
  [K in keyof ConfigureNeighborhoodSettings]-?: [K, ConfigureNeighborhoodSettings[K]];
}[keyof ConfigureNeighborhoodSettings];

/** Initial values for the steps */
const INITIAL_STEPS: Step[] = [
  {
    label: '1st Neighbors',
    status: NeighborStatus.Active,
    interactive: true,
  },
  {
    label: '2nd Neighbors',
    status: NeighborStatus.Inactive,
    interactive: false,
  },
  {
    label: 'Show Neighbors',
    status: NeighborStatus.Inactive,
    interactive: false,
  },
];

/** Initial/empty settings */
const INITIAL_SETTINGS: ConfigureNeighborhoodSettings = {
  node: { name: '', identifier: '', type: '', color: '' },
  nodeFilters1: [],
  edgeFilters1: [],
  nodeFilters2: [],
  edgeFilters2: [],
  metagraphView: false,
  maxNeighborhoodSize: 0,
};

/** Initial/empty default settings */
const INITIAL_DEFAULT_SETTINGS: NodeEdgeDefaultSettings = {
  autoCompleteNetwork: false,
  compoundMaxPhaseEnabled: false,
  compoundMaxPhase: 3,
  uniProtProteinSourceEnabled: false,
  trEmblEnabled: false,
  swissProtEnabled: false,
  selectedNodeList: [],
  selectedEdgeList: [],
  expressionLevelEnabled: false,
  leftControllerExpressionLevel: 0,
  rightControllerExpressionLevel: 100,
  compoundDiseasePhaseEnabled: false,
  compoundDiseasePhase: 3,
  geneDiseasesSourcesEnabled: false,
  textminingEnabled: false,
  knowledgeEnabled: false,
  experimentsEnabled: false,
  textminingZScoreEnabled: false,
  textminingZScore: 3,
  proteinConfidenceEnabled: false,
  proteinConfidence: 0.7,
  seapvalueCutoffEnabled: false,
  seapvalueCutoff: 1e-10,
};

/**
 * Configure Neighborhood component
 * Link to wiki: https://docs.google.com/presentation/d/1dpd9e5sgCoJRiE53CMST5ASBPDgHdb8dnQMu2GcUJS4/edit#slide=id.g13ee5438d4f_0_18
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'pasc-configure-neighborhood',
  templateUrl: './pasc-configure-neighborhood.component.html',
  styleUrls: ['./pasc-configure-neighborhood.component.scss'],
})
export class PASCConfigureNeighborhoodComponent {
  /** HTML class */
  @HostBinding('class') readonly clsName = 'pasc-configure-neighborhood';

  /** Whether the component needs to be sized */
  @HostBinding('class.sized') get sized(): boolean {
    return this.currentIndex >= 0;
  }

  /** Nodes */
  @Input() nodes: Node[] = [];

  /** Node types 1 */
  @Input() nodeList1: NodeTypeItemList[] = [];

  /** Edge types 1 */
  @Input() edgeList1: EdgeTypeItemList[] = [];

  /** Node types 2 */
  @Input() nodeList2: NodeTypeItemList[] = [];

  /** Edge types 2 */
  @Input() edgeList2: EdgeTypeItemList[] = [];
  
  /** Settings */
  @Input() settings: ConfigureNeighborhoodSettings = INITIAL_SETTINGS;
  
  /** Default Settings for components for Attribute Filter Form*/
  @Input() defaultSettings: NodeEdgeDefaultSettings = INITIAL_DEFAULT_SETTINGS;
  
  /** Whether to show examples */
  @Input() withExamples: boolean = false;
  
  /** Emits on search */
  @Output() readonly search = new EventEmitter<string>();

  /** Emits on setting change */
  @Output() readonly settingChange = new EventEmitter<PASCConfigureNeighborhoodSettingsChange>();

  /** Emits on close button click */
  @Output() readonly closeForm = new EventEmitter<void>();

  /** Emits when submit button click */
  @Output() readonly submitForm = new EventEmitter<void>();

  /** Save the states of components for Attribute Filter Form */
  @Output() readonly defaultSettingsChange = new EventEmitter<NodeEdgeDefaultSettings>();

  /** Emitted when the clear icon is clicked on Attribute Filter Form*/
  @Output() readonly clearIconClickAttributeFilterForm = new EventEmitter<void>();

  /** Emits when neighborhoods default button clicked */
  @Output() readonly defaultsClick = new EventEmitter<Node>();

  /** Current step index (Note -1 is the first value which simplifies step indexing) */
  currentIndex = -1;

  /** Form stepper steps */
  steps = INITIAL_STEPS;

  /** Node & edge default settings panel opened/closed */
  defaultSettingsPanelOpen = false;

  /** Positions for overlay  */
  readonly POSITION: ConnectedPosition[] = [
    {
      originX: 'end',
      originY: 'top',
      overlayX: 'start',
      overlayY: 'top',
      offsetX: 8,
      offsetY: -16,
    },
  ];

  /** Header sub label */
  get headerSubLabel(): string {
    const {
      settings: {
        node: { name, type },
      },
    } = this;
    return `${name} (${type})`;
  }

  /** Help label */
  get helpLabel(): string {
    return `Learn about ${this.steps[this.currentIndex].label}`;
  }

  /**
   * Gets default settings panel icon
   */
  get defaultSettingsPanelIcon(): string {
    return this.defaultSettingsPanelOpen ? 'default_neighborhood_selection_disabled' : 'default_neighborhood_selection';
  }

  /**
   * Goto a step in the form
   * Resets 2nd filters when going back to 1st filters step
   *
   * @param index New step
   */
  gotoStep(index: number): void {
    const { currentIndex, steps } = this;
    if (index === 0) {
      this.settingChange.emit(['nodeFilters2', []]);
      this.settingChange.emit(['edgeFilters2', []]);
    }
    this.steps = produce(steps, (draft) => {
      const [from, to, status] = this.getUpdateRange(index);
      this.updateStep(draft[currentIndex], NeighborStatus.Done, true);
      this.updateStep(draft[index], NeighborStatus.Active);
      for (let i = from; i < to; i++) {
        this.updateStep(draft[i], status);
      }
    });

    this.currentIndex = index;
  }

  /**
   * Tries to submit the form
   */
  submit(): void {
    if (this.currentIndex < 2) {
      this.gotoStep(2);
      return;
    }

    this.reset();
    this.submitForm.emit();
  }

  /**
   * Closes and resets the form
   */
  close(): void {
    this.reset();
    this.closeForm.emit();
  }

  /**
   * Toggles default settings panel
   */
  toggleDefaultSettingsPanel(): void {
    this.defaultSettingsPanelOpen = !this.defaultSettingsPanelOpen;
  }

  /**
   * Resets the form to initial state
   */
  reset(): void {
    this.currentIndex = -1;
    this.steps = INITIAL_STEPS;
    this.settings = INITIAL_SETTINGS;
    this.defaultSettingsPanelOpen = false;
  }

  /**
   * Updates a step with new values
   *
   * @param step Step to update
   * @param status New status
   * @param interactive Whether the step is interactive
   */
  private updateStep(step: Draft<Step> | undefined, status: NeighborStatus, interactive = false): void {
    if (step) {
      step.status = status;
      step.interactive = interactive;
    }
  }

  /**
   * Gets the range of steps to update with a new status
   *
   * @param index New index after update
   * @returns A tuple consisting of from index, to index (exclusive), and new status
   */
  private getUpdateRange(index: number): [from: number, to: number, status: NeighborStatus] {
    const { currentIndex, steps } = this;
    return currentIndex <= index ? [currentIndex + 1, index, NeighborStatus.Disabled] : [index + 1, steps.length, NeighborStatus.Inactive];
  }
}
