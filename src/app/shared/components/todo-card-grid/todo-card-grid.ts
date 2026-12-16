import { Component, computed, effect, input, output, signal } from '@angular/core';
import { TodoCard } from '../todo-card/todo-card';
import { ToDoTaskDto, UpdateToDoTaskDetailsCommand } from '../../../core/models/todo.model';
import {Banner} from "../banner/banner";
import {Severity} from "../../../core/models/Severity";
import {Variant} from "../../../core/models/Variant";
import { PagedResult } from '../../../core/models/ApiResponse';

@Component({
  selector: 'app-todo-card-grid',
  imports: [TodoCard, Banner],
  templateUrl: './todo-card-grid.html',
  styleUrl: './todo-card-grid.css',
})
export class TodoCardGrid {
  public isCompact = input<boolean>(false);
  public readonly virtualized = input<boolean>(false);
  public readonly pagedTasks = input.required<PagedResult<ToDoTaskDto>>();
  public cachedTasks = signal<ToDoTaskDto[]>([]);
  public readonly hasNextPage = computed<boolean>(() => this.pagedTasks().hasNextPage ?? false);
  public readonly totalCount = computed<number>(() => this.pagedTasks().totalCount ?? 0);
  public readonly hasPreviousPage = computed<boolean>(
    () => this.pagedTasks().hasPreviousPage ?? false,
  );
  public readonly pageSize = computed<number>(
    () => this.pagedTasks().pageSize ?? (this.virtualized() ? 8 : 16),
  );
  public readonly currentPage = computed<number>(() => this.pagedTasks().pageNumber ?? 1);
  public readonly totalPages = computed<number>(
    () => this.pagedTasks().totalPages ?? 1
  );

  public readonly onNthPagePrepend = output();
  public readonly loadMore = output<void>();
  public readonly pageChange = output<number>();

  protected readonly pageArray = computed(() => {
    const total = this.totalPages();
    return Array.from({ length: total }, (_, i) => i + 1);
  });
  constructor() {
    effect(() =>{
      const incoming = this.pagedTasks();
      if(this.virtualized() && incoming.pageNumber > 1){
        this.cachedTasks.update((prev) => [...prev, ...incoming.items]);
      }
      else{
        this.cachedTasks.set(incoming.items);
      }
    });
  }

  public prependTask(newTask: ToDoTaskDto): void{
    this.cachedTasks.update((tasks) => [newTask, ...tasks]);

  }
  public updateCachedTask(updateTaskCommand: UpdateToDoTaskDetailsCommand): void{
    this.cachedTasks.update((tasks) =>
      tasks.map((task) =>{
        if (task.id === updateTaskCommand.taskId) {
          return {
            ...task,
            title: updateTaskCommand.title,
            description: updateTaskCommand.description,
            estimatedPomodoros: updateTaskCommand.estimatedPomodoros,
            dueDate: updateTaskCommand.dueDate,
            updatedAt: new Date().toDateString(),
            isPriority: updateTaskCommand.isPriority,
            energyLevel: updateTaskCommand.energyLevel,
            modifyCount: task.modifyCount + 1,
          };
        }
        return task;
      })
    );
  }
  public deleteTaskFromCache(taskId: string): void{
    this.cachedTasks.update((tasks) => tasks.filter(t => t.id !== taskId));
  }
  protected readonly Severity = Severity;
  protected readonly Variant = Variant;
}
