import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TyreSizes } from './tyre-sizes';

describe('TyreSizes', () => {
  let component: TyreSizes;
  let fixture: ComponentFixture<TyreSizes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TyreSizes],
    }).compileComponents();

    fixture = TestBed.createComponent(TyreSizes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
