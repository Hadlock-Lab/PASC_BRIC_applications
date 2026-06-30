/** Reset the entire user state */
export declare class PASCSearch {
    readonly id: string;
    readonly type: string;
    readonly search: string;
    readonly options?: unknown;
    /** Action type */
    static readonly type = "[CovidSearch] CovidSearch";
    /**
     * Creates an instance of search.
     * @param id
     * @param type
     * @param search
     * @param [options]
     */
    constructor(id: string, type: string, search: string, options?: unknown);
}
