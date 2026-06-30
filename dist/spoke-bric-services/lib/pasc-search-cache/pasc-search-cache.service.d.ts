import { Observable } from 'rxjs';
import * as i0 from "@angular/core";
/** Abstract Service class for Search Network Data Cache Model */
export declare abstract class PASCSearchCacheService {
    /**
     * Searchs search cache service
     * @param type
     * @param search
     * @param [options]
     * @returns search
     */
    abstract search(type: string, search: string, options?: unknown): Observable<object[]>;
    static ɵfac: i0.ɵɵFactoryDeclaration<PASCSearchCacheService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<PASCSearchCacheService>;
}
