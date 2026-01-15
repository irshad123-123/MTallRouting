import { TestBed } from '@angular/core/testing';

import { SnachBarService } from './snach-bar.service';

describe('SnachBarService', () => {
  let service: SnachBarService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SnachBarService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
