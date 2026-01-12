import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserCreate } from './user-create.component';

describe('UserCreateComponentComponent', () => {
  let component: UserCreate;
  let fixture: ComponentFixture<UserCreate>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UserCreate]
    });
    fixture = TestBed.createComponent(UserCreate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
