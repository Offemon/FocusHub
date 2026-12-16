import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import {
  CompleteToDoTaskWithSessionCommand,
  CreateToDoTaskCommand,
  TaskEnergyLevel,
  TaskState,
  ToDoTaskDto,
  UpdateToDoTaskDetailsCommand,
} from '../models/todo.model';
import { map, Observable } from 'rxjs';
import { ApiResponse, PagedResult } from '../models/ApiResponse';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  private readonly http = inject(HttpClient);

  public initialTasks: PagedResult<ToDoTaskDto> = {
    items: [],
    pageNumber: 1,
    pageSize: 8,
    totalCount: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  };
  public emptyTask: ToDoTaskDto = {
    id: '',
    title: '',
    description: '',
    createdAt: '',
    currentState: TaskState.Active,
    estimatedPomodoros: 0,
    completedPomodoros: 0,
    dueDate: '',
    updatedAt: '',
    isPriority: false,
    energyLevel: TaskEnergyLevel.Medium,
    modifyCount: 0
  };
  public CreateToDoTask(request: CreateToDoTaskCommand): Observable<ApiResponse<ToDoTaskDto>> {
    return this.http.post<string>('/tasks', request).pipe(
      map((response: string): ApiResponse<ToDoTaskDto> => {
        const createdTask: ToDoTaskDto = {
          id: response,
          title: request.title,
          description: request.description,
          currentState: TaskState.Active,
          createdAt: new Date().toISOString(),
          estimatedPomodoros: request.estimatedPomodoros,
          completedPomodoros: 0,
          dueDate: request.dueDate,
          updatedAt: null,
          isPriority: request.isPriority,
          energyLevel: request.energyLevel,
          modifyCount: 0,
        };
        return {
          isSuccess: true,
          payload: createdTask,
        };
      }),
    );
  }
  public getTaskById(taskId: string): Observable<ApiResponse<ToDoTaskDto>> {
    const params = new HttpParams().set('taskId', taskId);
    return this.http.get<ToDoTaskDto>(`/tasks/single`, { params: params }).pipe(
      map((response) => {
        return {
          isSuccess: true,
          payload: response,
        };
      }),
    );
  }

  public UpdateToDoTask(
    command: UpdateToDoTaskDetailsCommand,
  ): Observable<ApiResponse<UpdateToDoTaskDetailsCommand>> {
    return this.http.put<void>(`/tasks/${command.taskId}`, command).pipe(
      map((): ApiResponse<UpdateToDoTaskDetailsCommand> => {
        return {
          isSuccess: true,
          payload: command,
        } as ApiResponse<UpdateToDoTaskDetailsCommand>;
      }),
    );
  }

  public TagToDoTaskComplete(taskId: string): Observable<ApiResponse<void>> {
    return this.http.put<void>(`/tasks/${taskId}/complete`, {}).pipe(
      map((): ApiResponse<void> => {
        return { isSuccess: true };
      }),
    );
  }
  public TagToDoTaskWithSessionComplete(
    taskId: string,
    sessionDurationMinutes: number,
  ): Observable<ApiResponse<string>> {
    const command: CompleteToDoTaskWithSessionCommand = { durationMinutes: sessionDurationMinutes };
    return this.http.put<void>(`/tasks/${taskId}/complete-with-session`, command).pipe(
      map((): ApiResponse<string> => {
        return {
          isSuccess: true,
          payload: taskId,
        };
      }),
    );
  }
  public ToggleToDoTaskPriority(taskId: string): Observable<ApiResponse<void>> {
    return this.http.put<void>(`/tasks/${taskId}/toggle-priority`, {}).pipe(
      map((): ApiResponse<void> => {
        return { isSuccess: true };
      }),
    );
  }
  public AbandonToDoTask(taskId: string): Observable<ApiResponse<void>> {
    return this.http.put<void>(`/tasks/${taskId}/abandon-task`, {}).pipe(
      map((): ApiResponse<void> => {
        return { isSuccess: true };
      }),
    );
  }
  public resolveTasks(
    pageNumber: number,
    pageSize: number,
  ): Observable<ApiResponse<PagedResult<ToDoTaskDto>>> {
    const params = new HttpParams()
      .set('pageNumber', pageNumber.toString())
      .set('pageSize', pageSize.toString());
    return this.http.get<PagedResult<ToDoTaskDto>>('/tasks', { params: params }).pipe(
      map((response) => {
        return {
          isSuccess: true,
          payload: response,
        };
      }),
    );
  }
  public resolveActiveTasks(
    pageNumber: number,
    pageSize: number,
    excludedTaskId?: string,
  ): Observable<ApiResponse<PagedResult<ToDoTaskDto>>> {
    const params = new HttpParams()
      .set('pageNumber', pageNumber.toString())
      .set('pageSize', pageSize.toString());
    if (excludedTaskId) params.set('excludedTaskId', excludedTaskId);
    return this.http.get<PagedResult<ToDoTaskDto>>('/tasks/active', { params: params }).pipe(
      map((response) => {
        return {
          isSuccess: true,
          payload: response,
        };
      }),
    );
  }
}
