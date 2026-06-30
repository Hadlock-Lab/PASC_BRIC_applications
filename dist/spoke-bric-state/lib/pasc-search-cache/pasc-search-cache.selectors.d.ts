import { PASCSearchCacheModel, PASCSearchEntry } from './pasc-search-cache.model';
/**
 * Search cache selectors
 */
export declare class PASCSearchCacheSelectors {
    /**
     * Selectors search cache selectors
     * @template T
     * @param state
     * @returns entry
     */
    static searchEntry<T>(state: PASCSearchCacheModel): (id: string) => PASCSearchEntry<T>;
    /**
     * Selectors search cache selectors
     * @template T
     * @param queryEntry
     * @returns result
     */
    static searchResult<T>(queryEntry: (id: string) => PASCSearchEntry<T>): (id: string, search: string) => T[];
    /**
     * Subs search
     * @template T
     * @param search
     * @param results
     * @returns search
     */
    private static subSearch;
    /**
     * Combines sub searches
     * @template T
     * @param results
     * @returns sub searches
     */
    private static combineSubSearches;
    /**
     * Searchs value
     * @param search
     * @param value
     * @returns true if value
     */
    private static searchValue;
}
