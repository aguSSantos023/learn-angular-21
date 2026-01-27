import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnimationsPage } from './animations-page';

describe('AnimationsPage', () => {
  let component: AnimationsPage;
  let fixture: ComponentFixture<AnimationsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnimationsPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AnimationsPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
