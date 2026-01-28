import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListedSeriesComponent } from './listed-series.component';

describe('ListedSeriesComponent', () => {
  let component: ListedSeriesComponent;
  let fixture: ComponentFixture<ListedSeriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListedSeriesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListedSeriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
