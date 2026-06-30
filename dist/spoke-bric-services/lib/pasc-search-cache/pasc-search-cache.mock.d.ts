import { Observable } from 'rxjs';
import { PASCSearchCacheService } from './pasc-search-cache.service';
import * as i0 from "@angular/core";
/** Implementation on Search Network Data Cache Service class */
export declare class PASCMockSearchCacheService extends PASCSearchCacheService {
    /**
     * Mock data for search any parkinson node
     */
    ['MOCK_ANY_PARKINSON']: {
        node_type: string;
        identifier: string;
        name: string;
        score: number;
    }[];
    /**
     * Mock data for search any cancer node
     */
    ['MOCK_ANY_CANCER']: {
        node_type: string;
        identifier: string;
        name: string;
        score: number;
    }[];
    /**
     * Searchs mock search cache serviceß
     * @param type
     * @param search
     * @param [options]
     * @returns search
     */
    search(_type: string, search: string, _options?: unknown): Observable<object[]>;
    static ɵfac: i0.ɵɵFactoryDeclaration<PASCMockSearchCacheService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<PASCMockSearchCacheService>;
}
