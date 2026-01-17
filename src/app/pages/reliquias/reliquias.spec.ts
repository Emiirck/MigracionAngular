import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Reliquias } from './reliquias';

describe('Reliquias', () => {
  let component: Reliquias;
  let fixture: ComponentFixture<Reliquias>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reliquias]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Reliquias);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
