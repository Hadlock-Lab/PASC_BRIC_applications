/* eslint-disable @typescript-eslint/naming-convention */
import { StateContext } from '@ngxs/store';
import { SearchCacheService } from '@spoke-bric/services';
import { of } from 'rxjs';
import { PASCSearch } from './pasc-search-cache.actions';
import { PASCSearchCacheModel, PASCSearchResult } from './pasc-search-cache.model';
import { PASCSearchCacheState } from './pasc-search-cache.state';


describe('SearchCacheState', () => {
  let ctx: jasmine.SpyObj<StateContext<PASCSearchCacheModel>>;
  let dataService: jasmine.SpyObj<SearchCacheService>;
  let state: PASCSearchCacheState;
  let latest: PASCSearchCacheModel;

  const searchResult: PASCSearchResult = {
    search: 'abc',
    data: [],
    timestamp: new Date()
  };

  const defaultState: PASCSearchCacheModel = {
    'test': {
      pending: [],
      lru: [],
      lruMaxSize: 5
    }
  };

  const existingPendingState: PASCSearchCacheModel = {
    'test': {
      pending: ['abc'],
      lru: [],
      lruMaxSize: 5
    }
  };

  const hasLruState: PASCSearchCacheModel = {
    'test': {
      pending: [],
      lru: [searchResult],
      lruMaxSize: 5
    }
  };

  const hasLruFullState: PASCSearchCacheModel = {
    'test': {
      pending: ['pqr'],
      lru: [searchResult, searchResult, searchResult],
      lruMaxSize: 3
    }
  };

  const hasPendingState = {
    'test': {
      pending: ['xyz'],
      lru: [],
      lruMaxSize: 3
    }
  };

  const newSearch: PASCSearch = {
    id: 'test1',
    type: 'any',
    search: 'abc',
  };

  const existSearch: PASCSearch = {
    id: 'test',
    type: 'any',
    search: 'abc',
  };

  const addPendingSearch: PASCSearch = {
    id: 'test',
    type: 'any',
    search: 'xyz',
  };

  const hasLruSearch: PASCSearch = {
    id: 'test',
    type: 'any',
    search: 'abc',
  };

  const testData = [
    {
      'node_type': 'Disease',
      'identifier': 'DOID:14332',
      'name': 'postencephalitic Parkinson disease',
      'score': 3.8243627548217773
    },
    {
      'node_type': 'Disease',
      'identifier': 'DOID:13548',
      'name': 'secondary Parkinson disease',
      'score': 3.8243627548217773
    },
    {
      'node_type': 'Disease',
      'identifier': 'DOID:384',
      'name': 'Wolff-Parkinson-White syndrome',
      'score': 3.3921937942504883
    }
  ];

  beforeEach(() => {
    ctx = jasmine.createSpyObj<StateContext<PASCSearchCacheModel>>(['getState', 'setState', 'dispatch']);
    dataService = jasmine.createSpyObj<SearchCacheService>(['search']);
    state = new PASCSearchCacheState(dataService);
    latest = defaultState;

    ctx.setState.and.callFake(val => {
      latest = typeof val === 'function' ? val(latest) : val;
      return latest;
    });
    ctx.getState.and.returnValue(latest);
    dataService.search.and.returnValue(of(testData));
  });

  it('search action', () => {
    const searchCacheActions = new PASCSearch('test','any','abc');
    expect(searchCacheActions).toBeDefined();
  });

  it('search(ctx, search) new search id', async () => {
    state.search(ctx, newSearch);
  });

  it('search(ctx, search) new pending', async () => {
    state.search(ctx, existSearch);
  });

  it('search(ctx, search) test pending', async () => {
    ctx.getState.and.returnValue(existingPendingState);
    state.search(ctx, existSearch);
  });

  it('search(ctx, search) add pending', async () => {
    state.search(ctx, addPendingSearch)?.subscribe();
    ctx.setState.and.callFake(val => {
      latest = typeof val === 'function' ? val(hasPendingState) : val;
      return latest;
    });
    expect(hasPendingState['test'].pending.length).toEqual(1);
  });

  it('search(ctx, search) has lru result', async () => {
    ctx.getState.and.returnValue(hasLruState);
    state.search(ctx, hasLruSearch);
    expect(latest['test'].lru.length).toEqual(1);
  });

  it('search(ctx, search) lru is full result', async () => {
    ctx.getState.and.returnValue(hasLruFullState);
    ctx.setState.and.callFake(val => {
      latest = typeof val === 'function' ? val(hasLruFullState) : val;
      return latest;
    });
    state.search(ctx, addPendingSearch)?.subscribe();
    expect(hasLruFullState['test'].lru.length).toEqual(3);
  });

});

