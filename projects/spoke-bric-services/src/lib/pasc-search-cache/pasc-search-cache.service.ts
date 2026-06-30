import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

/** Abstract Service class for Search Network Data Cache Model */
@Injectable()
export abstract class PASCSearchCacheService {

  /**
   * Searchs search cache service
   * @param type
   * @param search
   * @param [options]
   * @returns search
   */
  abstract search(type: string, search: string, options?: unknown): Observable<object[]>;
}
