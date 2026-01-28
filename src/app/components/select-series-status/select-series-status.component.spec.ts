import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectSeriesStatusComponent } from './select-series-status.component';

describe('SelectSeriesStatusComponent', () => {
  let component: SelectSeriesStatusComponent;
  let fixture: ComponentFixture<SelectSeriesStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SelectSeriesStatusComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SelectSeriesStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
