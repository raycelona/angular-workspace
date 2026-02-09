import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StencilWrappers } from './stencil-wrappers';

describe('StencilWrappers', () => {
  let component: StencilWrappers;
  let fixture: ComponentFixture<StencilWrappers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StencilWrappers]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StencilWrappers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
