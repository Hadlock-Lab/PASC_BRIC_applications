import { Injectable } from '@angular/core';
import { Action, State, StateContext } from '@ngxs/store';
import { produce } from 'immer';
import { map, Observable, tap } from 'rxjs';
import { PASCSearchCacheService } from '@spoke-bric/services';
import { PASCSearch } from './pasc-search-cache.actions';

import { PASCSearchCacheModel, PASCSearchResult } from './pasc-search-cache.model';

/** Helper alias for action handler's ctx argument */
type Context = StateContext<PASCSearchCacheModel>;

/** LRU Cache MAX SIZE */
const LRU_MAX_SIZE = 5;

/**
 * SearchCacheModel State
 */
@State<PASCSearchCacheModel>({
  name: 'pascSearchCache',
  defaults: {}
})
@Injectable()
export class PASCSearchCacheState {

  /**
   * Creates an instance of search cache state.
   * @param searchService
   */
  constructor(private readonly searchService: PASCSearchCacheService) { }


  /**
   * Actions search cache state
   * @param ctx
   * @param { id, type, search, options }
   * @returns search
   */
  @Action(PASCSearch)
  search(ctx: Context, { id, type, search, options }: PASCSearch): Observable<unknown> | void {
    // TODO debouncing?
    const { pending, lru } = ctx.getState()[id] ?? {};
    if (pending?.includes(search)) {
      return;
    }

    const index = lru?.findIndex(r => r.search === search);
    if (index >= 0) {
      this.moveLruEntry(ctx, id, index);
      return;
    }

    this.addPending(ctx, id, search);
    return this.searchService.search(type, search, options).pipe(
      map((data): PASCSearchResult<unknown> => ({ search, data, timestamp: new Date() })),
      tap(result => this.addResult(ctx, id, result))
    );
  }

  /**
   * Moves lru entry
   * @param { setState }
   * @param id
   * @param index
   */
  private moveLruEntry({ setState }: Context, id: string, index: number): void {
    setState(produce(draft => {
      const { lru } = draft[id];
      const [item] = lru.splice(index, 1);
      lru.unshift(item);
    }));
  }

  /**
   * Adds pending
   * @param { setState }
   * @param id
   * @param search
   */
  private addPending({ setState }: Context, id: string, search: string): void {
    setState(produce(draft => {
      draft[id] ??= { pending: [], lru: [], lruMaxSize: LRU_MAX_SIZE };
      draft[id].pending.push(search);
    }));
  }

  /**
   * Adds result
   * @param { setState }
   * @param id
   * @param result
   */
  private addResult({ setState }: Context, id: string, result: PASCSearchResult): void {
    setState(produce(draft => {
      const { pending, lru, lruMaxSize } = draft[id];

      pending.splice(pending.indexOf(result.search), 1);
      lru.unshift(result);
      if (lru.length > lruMaxSize) {
        lru.pop();
      }
    }));
  }
}
