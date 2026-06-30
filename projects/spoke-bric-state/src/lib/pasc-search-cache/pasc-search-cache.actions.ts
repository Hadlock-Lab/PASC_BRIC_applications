/** Reset the entire user state */
export class PASCSearch {
  /** Action type */
  static readonly type = '[CovidSearch] CovidSearch';

  /**
   * Creates an instance of search.
   * @param id
   * @param type
   * @param search
   * @param [options]
   */
  constructor(
    readonly id: string,
    readonly type: string,
    readonly search: string,
    readonly options?: unknown
  ) { }
}
