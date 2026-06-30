import { HttpClient } from '@angular/common/http';
import { Inject, Injectable, InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';

import { PASCSearchCacheService } from './pasc-search-cache.service';

/**  Search service api endpoint injection */
export const COVID_SEARCH_TYPE_DATA_ENDPOINT = new InjectionToken<string>('Network data api endpoint for PASC covid search');

/** Implementation on Search Network Data Cache Service class */
@Injectable({ providedIn: 'root' })
export class PASCSearchCacheImplService extends PASCSearchCacheService {

  /**
   * Creates an instance of search cache impl service.
   * @param http
   * @param networkApiEndpoint
   */
  constructor(
    private readonly http: HttpClient,
    @Inject(COVID_SEARCH_TYPE_DATA_ENDPOINT) private readonly searchApiEndpoint: string) {
    super();
  }

  /**
   * Searchs search cache impl service
   * @param type
   * @param search
   * @param [options]
   * @returns search
   */
  search(type: string, search: string, _options?: unknown): Observable<object[]> {
    search = search
      .replace(/'/g, '%5C%27') //escape apostrophes
      .replace(/-/g, '?'); //replace hyphens

    const path = [
      this.searchApiEndpoint,
      type,
      search
    ];
    const url = path.join('/');

    return this.http.get<object[]>(url, { responseType: 'json' });
  }
}
