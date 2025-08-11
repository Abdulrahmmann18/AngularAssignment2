import { TestBed } from '@angular/core/testing';

import { SMeal } from './s-meal';

describe('SMeal', () => {
  let service: SMeal;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SMeal);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
