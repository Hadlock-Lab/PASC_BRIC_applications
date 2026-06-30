import { TestBed } from '@angular/core/testing';
import { NgxsSelectSnapshotModule } from '@ngxs-labs/select-snapshot';
import { NgxsModule } from '@ngxs/store';
import { Shallow } from 'shallow-render';

import { PASCDisclaimerPageComponent } from './pasc-disclaimer-page.component';
import { PASCDisclaimerPageModule } from './pasc-disclaimer-page.module';


describe('PASCDisclaimerPageComponent', () => {
  let shallow: Shallow<PASCDisclaimerPageComponent>;


  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [NgxsModule.forRoot([], { developmentMode: true }), NgxsSelectSnapshotModule.forRoot()]
    });

    shallow = new Shallow(PASCDisclaimerPageComponent, PASCDisclaimerPageModule);
  });

  it('creates', async () => {
    const { instance } = await shallow.render();
    expect(instance).toBeDefined();
  });

});
