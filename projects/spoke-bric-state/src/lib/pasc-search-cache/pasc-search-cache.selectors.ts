import { Selector } from '@ngxs/store';

import { PASCSearchCacheModel, PASCSearchEntry, PASCSearchResult } from './pasc-search-cache.model';
import { PASCSearchCacheState } from './pasc-search-cache.state';

/** EMPTY RESULT Model */
const EMPTY_RESULT: PASCSearchResult = { search: '', data: [], timestamp: new Date() };

/**
 * Search cache selectors
 */
export class PASCSearchCacheSelectors {

  /**
   * Selectors search cache selectors
   * @template T
   * @param state
   * @returns entry
   */
  @Selector([PASCSearchCacheState])
  static searchEntry<T>(state: PASCSearchCacheModel): (id: string) => PASCSearchEntry<T> {
    return id => state[id] as PASCSearchEntry<T>;
  }

  /**
   * Selectors search cache selectors
   * @template T
   * @param queryEntry
   * @returns result
   */
  @Selector([PASCSearchCacheSelectors.searchEntry])
  static searchResult<T>(queryEntry: (id: string) => PASCSearchEntry<T>): (id: string, search: string) => T[] {
    return (id, search) => {
      const entry = queryEntry(id);
      if (!entry || entry.lru.length === 0) {
        return [];
      }

      const result = entry.lru.find(r => r.search === search);
      if (result) {
        return result.data.slice(0, 20);
      }

      const prefixMatches = entry.lru.filter(r => search.startsWith(r.search));
      if (prefixMatches.length) {
        return this.subSearch(search, prefixMatches).slice(0, 20);
      }

      const subMatches = entry.lru.filter(r => r.search.startsWith(search));
      return this.combineSubSearches(subMatches).slice(0, 20);
    };
  }

  /**
   * Subs search
   * @template T
   * @param search
   * @param results
   * @returns search
   */
  private static subSearch<T>(search: string, results: PASCSearchResult<T>[]): T[] {
    const closest = results.reduce(
      (acc, result) => acc.search.length > result.search.length ? acc : result,
      // eslint-disable-next-line @typescript-eslint/prefer-reduce-type-parameter
      EMPTY_RESULT as PASCSearchResult<T>
    );
    search = search.toLowerCase();

    const result: T[] = [];
    for (const item of closest.data) {
      for (const key in item) {
        if (this.searchValue(search, item[key])) {
          result.push(item);
          break;
        }
      }
    }

    return result;
  }

  /**
   * Combines sub searches
   * @template T
   * @param results
   * @returns sub searches
   */
  private static combineSubSearches<T>(results: PASCSearchResult<T>[]): T[] {
    return results.reduce<T[]>((acc, result) => acc.concat(result.data), []);
  }

  /**
   * Searchs value
   * @param search
   * @param value
   * @returns true if value
   */
  private static searchValue(search: string, value: unknown): boolean {
    if (typeof value === 'string' || typeof value === 'number') {
      return String(value).toLowerCase().includes(search);
    }
    return false;
  }
}
