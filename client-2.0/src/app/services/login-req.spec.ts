import { TestBed } from '@angular/core/testing';

import { LoginReq } from './login-req';

describe('LoginReq', () => {
  let service: LoginReq;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoginReq);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
