/**
 * Search result
 * @template T
 */
export interface PASCSearchResult<T = unknown> {
    /**
     * search string
     */
    search: string;
    /**
     * search data
     */
    data: T[];
    /**
     * search timestamp
     */
    timestamp: Date;
}
/**
 * Search entry
 * @template T
 */
export interface PASCSearchEntry<T = unknown> {
    /**
     * search entry pending
     */
    pending: string[];
    /**
     * search entry lru
     */
    lru: PASCSearchResult<T>[];
    /**
     * search lru max size
     */
    lruMaxSize: number;
}
export declare type PASCSearchCacheModel = Record<string, PASCSearchEntry<unknown>>;
