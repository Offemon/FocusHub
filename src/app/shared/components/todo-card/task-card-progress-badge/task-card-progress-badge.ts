import { Component, computed, input } from '@angular/core';
import { TaskState, TaskStateType } from '../../../../core/models/todo.model';
import { GoogleIcons, MaterialIcons } from '../../../../core/models/google.material.icons';

@Component({
  imports: [],
  selector: 'app-task-card-progress-badge',
  styleUrl: './task-card-progress-badge.css',
  templateUrl: './task-card-progress-badge.html',
})
export class TaskCardProgressBadge {
  public readonly taskState = input.required<TaskStateType>();
  public readonly completedPomodoros = input.required<number>();
  public readonly estimatedPomodoros = input.required<number>();
  protected readonly badgeLabel = computed<string>(() => {
    if (this.taskState() === TaskState.Completed) {
      return "Completed";
    }
    if (this.taskState() === TaskState.Abandoned) {
      return 'Abandoned';
    }
    if (this.taskState() === TaskState.Missed) {
      return 'Missed';
    }
    if (this.taskState() === TaskState.Active && this.completedPomodoros() === 0) {
      return 'Pending';
    }
    if (
      this.taskState() === TaskState.Active &&
      this.completedPomodoros() < this.estimatedPomodoros()
    ) {
      return 'Ongoing';
    }
    if (
      this.taskState() === TaskState.Active &&
      this.completedPomodoros() >= this.estimatedPomodoros()
    ) {
      return 'Overtime';
    }
    else{
      return "Unknown";
    }
  });
  protected readonly badgeIcon = computed<MaterialIcons>(() => {
    if (this.taskState() === TaskState.Completed) {
      return GoogleIcons.CheckCircle;
    }
    if (this.taskState() === TaskState.Abandoned) {
      return GoogleIcons.Cancel;
    }
    if (this.taskState() === TaskState.Missed) {
      return GoogleIcons.HourglassEmpty;
    }
    if (this.taskState() === TaskState.Active && this.completedPomodoros() === 0) {
      return GoogleIcons.Pending;
    }
    if (
      this.taskState() === TaskState.Active &&
      this.completedPomodoros() < this.estimatedPomodoros()
    ) {
      return GoogleIcons.ClockLoader20;
    }
    if (
      this.taskState() === TaskState.Active &&
      this.completedPomodoros() >= this.estimatedPomodoros()
    ) {
      return GoogleIcons.MoreTime;
    }
    else {
      return GoogleIcons.Abc;
    }
  });
  public readonly badgeStyle = computed<string>(() =>{
    if(this.taskState() === TaskState.Completed){
      return "task-status completed";
    }
    if(this.taskState() === TaskState.Abandoned){
      return "task-status abandoned";
    }
    if(this.taskState() === TaskState.Missed){
      return "task-status missed";
    }
    if(this.taskState() === TaskState.Active && this.completedPomodoros() === 0){
      return "task-status pending";
    }
    if (this.taskState() === TaskState.Active && this.completedPomodoros() < this.estimatedPomodoros()) {
      return 'task-status ongoing';
    }
    if (this.taskState() === TaskState.Active && this.completedPomodoros() >= this.estimatedPomodoros()) {
      return 'task-status overtime';
    }
    else
      return "";
  });
}
