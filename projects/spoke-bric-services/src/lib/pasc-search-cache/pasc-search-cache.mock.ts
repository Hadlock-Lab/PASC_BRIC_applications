import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

import { PASCSearchCacheService } from './pasc-search-cache.service';

/** Implementation on Search Network Data Cache Service class */
@Injectable({ providedIn: 'root' })
export class PASCMockSearchCacheService extends PASCSearchCacheService {
  /**
   * Mock data for search any parkinson node
   */
  ['MOCK_ANY_PARKINSON'] = [
    {
      ['node_type']: 'Disease',
      'identifier': 'DOID:14332',
      'name': 'postencephalitic Parkinson disease',
      'score': 4.104959487915039
    },
    {
      ['node_type']: 'Disease',
      'identifier': 'DOID:13548',
      'name': 'secondary Parkinson disease',
      'score': 4.104959487915039
    },
    {
      ['node_type']: 'Disease',
      'identifier': 'DOID:384',
      'name': 'Wolff-Parkinson-White syndrome',
      'score': 3.3542118072509766
    }
  ];

  /**
   * Mock data for search any cancer node
   */
  ['MOCK_ANY_CANCER'] = [
    {
      ['node_type']: 'Disease',
      'identifier': 'DOID:162',
      'name': 'cancer',
      'score': 5.268832683563232
    },
    {
      ['node_type']: 'SideEffect',
      'identifier': 'C0153452',
      'name': 'Gallbladder cancer',
      'score': 3.749485969543457
    },
    {
      ['node_type']: 'SideEffect',
      'identifier': 'C0153392',
      'name': 'Nasopharyngeal cancer',
      'score': 3.749485969543457
    },
    {
      ['node_type']: 'SideEffect',
      'identifier': 'C0007114',
      'name': 'Skin cancer',
      'score': 3.749485969543457
    },
    {
      ['node_type']: 'SideEffect',
      'identifier': 'C0007113',
      'name': 'Rectal cancer',
      'score': 3.749485969543457
    },
    {
      ['node_type']: 'Disease',
      'identifier': 'DOID:5875',
      'name': 'retroperitoneal cancer',
      'score': 3.749485969543457
    },
    {
      ['node_type']: 'Disease',
      'identifier': 'DOID:1863',
      'name': 'skull cancer',
      'score': 3.749485969543457
    }];

  /**
   * Searchs mock search cache serviceß
   * @param type
   * @param search
   * @param [options]
   * @returns search
   */
  search(_type: string, search: string, _options?: unknown): Observable<object[]> {
    if (search === 'name:parkinson') {
      return of(this.MOCK_ANY_PARKINSON);
    }

    if (search ==='name:cancer') {
      return of(this.MOCK_ANY_CANCER);
    }
    return of([]);
  }
}
