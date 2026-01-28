import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndividualSeriesComponent } from './individual-series.component';

describe('IndividualSeriesComponent', () => {
  let component: IndividualSeriesComponent;
  let fixture: ComponentFixture<IndividualSeriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndividualSeriesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(IndividualSeriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
