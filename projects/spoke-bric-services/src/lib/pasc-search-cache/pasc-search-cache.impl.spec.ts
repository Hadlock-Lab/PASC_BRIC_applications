import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { PASCSearchCacheImplService, COVID_SEARCH_TYPE_DATA_ENDPOINT } from './pasc-search-cache.impl';


describe('NetworkDataImpService', () => {

  let controller: HttpTestingController;
  let service: PASCSearchCacheImplService;

  const searchResult: object[] = [new Object('aab'),new Object('abc')];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        { provide: COVID_SEARCH_TYPE_DATA_ENDPOINT, useValue: 'http://matebioservices-spoke.com:8000/covidsearch' }
      ]
    });

    controller = TestBed.inject(HttpTestingController);
    service = TestBed.inject(PASCSearchCacheImplService);
  });

  afterEach(() => {
    controller.verify();
  });

  describe('search(type, search, options)', () => {
    it('get search result of given type', async () => {
      const result = service.search('any','cancer', undefined).toPromise();
      const req = controller.expectOne('http://matebioservices-spoke.com:8000/search/any/cancer');
      const { method, responseType } = req.request;

      expect(method).toEqual('GET');
      expect(responseType).toEqual('json');

      req.flush(searchResult);
      await expectAsync(result).toBeResolvedTo(searchResult );
    });
  });

});

