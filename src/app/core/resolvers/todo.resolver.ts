import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { TodoService } from '../services/todo.service';
import { Observable } from 'rxjs';
import { ApiResponse, PagedResult } from '../models/ApiResponse';
import { ToDoTaskDto } from '../models/todo.model';
import { NumericalConstants } from '../constants/number.constants';

export const todoResolver: ResolveFn<ApiResponse<ToDoTaskDto>> = (route, _state) => {
  const todoService = inject(TodoService);
  const taskId = route.paramMap.get('id');
  if(taskId)
    return todoService.getTaskById(taskId);
  return {
    isSuccess: false
  };
};
export const todoListResolver: ResolveFn<ApiResponse<PagedResult<ToDoTaskDto>>> = (_route, _state) => {
  const todoService = inject(TodoService);
  return todoService.resolveTasks(NumericalConstants.InitialPageNumber, NumericalConstants.TodoCardGridPagedSize);
};

export const liteTodoListResolver: ResolveFn<ApiResponse<PagedResult<ToDoTaskDto>>> = (route, _state): Observable<ApiResponse<PagedResult<ToDoTaskDto>>> => {
  const todoService = inject(TodoService);
  const excludedTaskId = route.paramMap.get('id');
  console.log(excludedTaskId);
  if(excludedTaskId)
    return todoService.resolveActiveTasks(NumericalConstants.InitialPageNumber, NumericalConstants.TodoCardGridVirtualSize, excludedTaskId);
  return todoService.resolveActiveTasks(
    NumericalConstants.InitialPageNumber,
    NumericalConstants.TodoCardGridVirtualSize,
  );
};
