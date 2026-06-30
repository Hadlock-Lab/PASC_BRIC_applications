import { StateContext } from '@ngxs/store';
import { Observable } from 'rxjs';
import { PASCSearchCacheService } from '@spoke-bric/services';
import { PASCSearch } from './pasc-search-cache.actions';
import { PASCSearchCacheModel } from './pasc-search-cache.model';
import * as i0 from "@angular/core";
/** Helper alias for action handler's ctx argument */
declare type Context = StateContext<PASCSearchCacheModel>;
/**
 * SearchCacheModel State
 */
export declare class PASCSearchCacheState {
    private readonly searchService;
    /**
     * Creates an instance of search cache state.
     * @param searchService
     */
    constructor(searchService: PASCSearchCacheService);
    /**
     * Actions search cache state
     * @param ctx
     * @param { id, type, search, options }
     * @returns search
     */
    search(ctx: Context, { id, type, search, options }: PASCSearch): Observable<unknown> | void;
    /**
     * Moves lru entry
     * @param { setState }
     * @param id
     * @param index
     */
    private moveLruEntry;
    /**
     * Adds pending
     * @param { setState }
     * @param id
     * @param search
     */
    private addPending;
    /**
     * Adds result
     * @param { setState }
     * @param id
     * @param result
     */
    private addResult;
    static ɵfac: i0.ɵɵFactoryDeclaration<PASCSearchCacheState, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<PASCSearchCacheState>;
}
export {};
