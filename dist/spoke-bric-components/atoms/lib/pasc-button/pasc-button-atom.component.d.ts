import { EventEmitter } from '@angular/core';
import * as i0 from "@angular/core";
/**
 * Button component, with styling and outputs for common events.
 * Link to Wiki: https://github.com/cns-iu/spoke-bric/wiki/Button
 */
export declare class PASCButtonComponent {
    /** HTML class name */
    readonly clsName = "pasc-button";
    /**
     * type - determines the kind of button the user can select
     */
    type: 'primary' | 'secondary';
    /**
     * text label of the button
     */
    text: string;
    /**
     * disabled attribute of the button
     */
    disabled?: boolean;
    /**
     * Emits when the button is clicked
     */
    readonly buttonClick: EventEmitter<void>;
    static ɵfac: i0.ɵɵFactoryDeclaration<PASCButtonComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<PASCButtonComponent, "pasc-button", never, { "type": "type"; "text": "text"; "disabled": "disabled"; }, { "buttonClick": "buttonClick"; }, never, never>;
}
