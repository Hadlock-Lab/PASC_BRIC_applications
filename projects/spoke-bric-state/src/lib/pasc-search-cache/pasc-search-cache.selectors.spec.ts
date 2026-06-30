import { PASCSearchCacheModel, PASCSearchEntry, PASCSearchResult } from './pasc-search-cache.model';
import { PASCSearchCacheSelectors } from './pasc-search-cache.selectors';

describe('PASCSearchCacheSelectors', () => {
  const testState: PASCSearchCacheModel = {
    'test': {
      pending: [],
      lru: [],
      lruMaxSize: 0
    }
  };

  describe('searchEntry', () => {
    it('returns the search entry base on id', () => {
      const result = PASCSearchCacheSelectors.searchEntry(testState);
      expect(result('test')).toEqual(testState.test);
    });
  });

  describe('searchResult', () => {
    it('contions check for empty search', () => {

      const testSearchEntry: PASCSearchEntry = {
        pending:[],
        lru: [],
        lruMaxSize: 0
      };

      const queryEntry = (_id: string) => testSearchEntry;

      const result = PASCSearchCacheSelectors.searchResult(queryEntry);
      expect(result('test', 'abc')).toEqual([]);
    });

    it('contions check for exact search', () => {

      const searchResult: PASCSearchResult = {
        search: 'abc',
        data: [ new Object(), new Object(), new Object()],
        timestamp: new Date()
      };

      const testSearchEntry: PASCSearchEntry = {
        pending:[],
        lru: [searchResult],
        lruMaxSize: 0
      };

      const queryEntry = (_id: string) => testSearchEntry;

      const result = PASCSearchCacheSelectors.searchResult(queryEntry);
      expect(result('test', 'abc')).toEqual([ new Object(), new Object(), new Object()]);
    });

    // ['abc', 'abd'] //combine search -> ab
    it('contions check for combine search', () => {

      const searchResult: PASCSearchResult = {
        search: 'abc',
        data: [ new Object(), new Object(), new Object()],
        timestamp: new Date()
      };

      const searchResult2: PASCSearchResult = {
        search: 'abd',
        data: [ new Object(), new Object(), new Object()],
        timestamp: new Date()
      };


      const testSearchEntry: PASCSearchEntry = {
        pending:[],
        lru: [searchResult, searchResult2],
        lruMaxSize: 0
      };

      const queryEntry = (_id: string) => testSearchEntry;

      const result = PASCSearchCacheSelectors.searchResult(queryEntry);
      expect(result('test', 'ab')).toEqual([ new Object(), new Object(), new Object(), new Object(), new Object(), new Object()]);
    });

    // ['ab', 'a'] // subsearch -> abc
    it('contions check for subsearch search', () => {

      const searchResult: PASCSearchResult = {
        search: 'ab',
        data: [{ 'name': 'abcd' } , { name: new Object() }],
        timestamp: new Date()
      };

      const searchResult2: PASCSearchResult = {
        search: 'a',
        data: [{ 'name': 'abcd' } , { name: new Object() }],
        timestamp: new Date()
      };

      const testSearchEntry: PASCSearchEntry = {
        pending:[],
        lru: [searchResult, searchResult2],
        lruMaxSize: 0
      };

      const queryEntry = (_id: string) => testSearchEntry;

      const result = PASCSearchCacheSelectors.searchResult(queryEntry);
      expect(result('test', 'abc')).toEqual([{ 'name': 'abcd' } ]);
    });


  });
});
