import { TestBed } from '@angular/core/testing';

import { CodenamesApiService } from './codenames-api.service';

describe('CodenamesApiService', () => {
  let service: CodenamesApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CodenamesApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
