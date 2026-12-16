import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TaskCardProgressBadge } from './task-card-progress-badge';

describe('TaskCardProgressBadge', () => {
  let component: TaskCardProgressBadge;
  let fixture: ComponentFixture<TaskCardProgressBadge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskCardProgressBadge],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskCardProgressBadge);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
