import { Component, inject, Signal, viewChild } from '@angular/core';
import { ModalService } from '../../core/services/modal';
import { CreateTodoForm } from './components/create-todo-form/create-todo-form';
import { CreateToDoTaskCommand, ToDoTaskDto } from '../../core/models/todo.model';
import { TodoService } from '../../core/services/todo.service';
import { TodoCardGrid } from '../../shared/components/todo-card-grid/todo-card-grid';
import { SnackbarService } from '../../core/services/snackbar';
import { StringDefaults } from '../../core/models/system.string.defaults';
import { ApiResponse, PagedResult } from '../../core/models/ApiResponse';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { Banner } from '../../shared/components/banner/banner';
import { Severity } from '../../core/models/Severity';
import { Variant } from '../../core/models/Variant';
import { getResolvedTasksStream } from '../../core/utils/route-data';
import { ROUTE_DATA_KEYS } from '../../core/constants/route.constants';
import { NumericalConstants } from '../../core/constants/number.constants';


@Component({
  selector: 'app-todo',
  imports: [TodoCardGrid, Banner],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo {
  private readonly modalService = inject(ModalService);
  private readonly route = inject(ActivatedRoute);
  private readonly snackbarService = inject(SnackbarService);
  protected readonly todoService = inject(TodoService);
  protected readonly todoCardGridPageSize: number = 32;
  protected readonly todoCardGridInstance = viewChild.required(TodoCardGrid);

  protected readonly pagedTodoTasks: Signal<ApiResponse<PagedResult<ToDoTaskDto> | never>> =
    toSignal(
      getResolvedTasksStream(
        this.route,
        ROUTE_DATA_KEYS.PAGED_TODOS,
        this.todoService.initialTasks,
      ),
      {
        initialValue: {
          isSuccess: true,
          payload: this.todoService.initialTasks,
        },
      },
    );
  public openTaskCreationDialog(): void {
    const dialog = this.modalService.show(CreateTodoForm, {
      title: 'Create a new To-do',
      maxWidth: 'md',
      closeOnOverlayClick: true,
    });
    dialog.onResult.then((newTaskPayload: CreateToDoTaskCommand | null | undefined) => {
      if (newTaskPayload && typeof newTaskPayload === 'object') {
        this.todoService.CreateToDoTask(newTaskPayload).subscribe({
          next: (response) => {
            if (response.isSuccess){
              if (response.payload){
                this.snackbarService.showSuccess('Task successfully created');
                if(this.todoCardGridInstance().currentPage() === 1 || this.todoCardGridInstance().virtualized()){
                  this.todoCardGridInstance().prependTask(response.payload);
                }
                else{
                  this.onPageChanged(this.todoCardGridInstance().currentPage());
                }
              }
            }
            else
              this.snackbarService.showWarning(
                `Failed to create task: ${response.errors?.join(',\n')}`,
              );
          },
          error: (err) => {
            this.snackbarService.showError(`${StringDefaults.UnknownInfraError}: ${err}`);
          },
        });
      }
    });
  }
  private onPageChanged(gridCurrentPage: number): void{
    this.todoService.resolveTasks(gridCurrentPage, NumericalConstants.TodoCardGridPagedSize).subscribe({
      next: response => {
        if(response.isSuccess && response.payload)
        this.todoCardGridInstance().cachedTasks.set(response.payload.items);
      }
    });
  }
  protected readonly Severity = Severity;
  protected readonly Variant = Variant;
}
