import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TyreShowcase } from './tyre-showcase';

describe('TyreShowcase', () => {
  let component: TyreShowcase;
  let fixture: ComponentFixture<TyreShowcase>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TyreShowcase],
    }).compileComponents();

    fixture = TestBed.createComponent(TyreShowcase);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
