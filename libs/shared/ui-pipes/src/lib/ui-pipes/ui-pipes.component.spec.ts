import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UiPipesComponent } from './ui-pipes.component';

describe('UiPipesComponent', () => {
  let component: UiPipesComponent;
  let fixture: ComponentFixture<UiPipesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiPipesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UiPipesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
