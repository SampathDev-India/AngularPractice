import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsersComponet } from './users.componet';

describe('UsersComponet', () => {
  let component: UsersComponet;
  let fixture: ComponentFixture<UsersComponet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsersComponet]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UsersComponet);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
