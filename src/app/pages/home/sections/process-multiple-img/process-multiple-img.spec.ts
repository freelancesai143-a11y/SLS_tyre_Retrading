import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProcessMultipleImg } from './process-multiple-img';

describe('ProcessMultipleImg', () => {
  let component: ProcessMultipleImg;
  let fixture: ComponentFixture<ProcessMultipleImg>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProcessMultipleImg],
    }).compileComponents();

    fixture = TestBed.createComponent(ProcessMultipleImg);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
