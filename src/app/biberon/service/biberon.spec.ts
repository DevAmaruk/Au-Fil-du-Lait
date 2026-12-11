import { TestBed } from '@angular/core/testing';
import { Biberon } from './biberon';

describe('Biberon', () => {
  let service: Biberon;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Biberon);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
