import { HttpClient } from '@angular/common/http';
import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { PASCSearchCacheService } from './pasc-search-cache.service';
import * as i0 from "@angular/core";
/**  Search service api endpoint injection */
export declare const COVID_SEARCH_TYPE_DATA_ENDPOINT: InjectionToken<string>;
/** Implementation on Search Network Data Cache Service class */
export declare class PASCSearchCacheImplService extends PASCSearchCacheService {
    private readonly http;
    private readonly searchApiEndpoint;
    /**
     * Creates an instance of search cache impl service.
     * @param http
     * @param networkApiEndpoint
     */
    constructor(http: HttpClient, searchApiEndpoint: string);
    /**
     * Searchs search cache impl service
     * @param type
     * @param search
     * @param [options]
     * @returns search
     */
    search(type: string, search: string, _options?: unknown): Observable<object[]>;
    static ɵfac: i0.ɵɵFactoryDeclaration<PASCSearchCacheImplService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<PASCSearchCacheImplService>;
}
