import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeriesUnderReviewComponent } from './series-under-review.component';

describe('SeriesUnderReviewComponent', () => {
  let component: SeriesUnderReviewComponent;
  let fixture: ComponentFixture<SeriesUnderReviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeriesUnderReviewComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SeriesUnderReviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
