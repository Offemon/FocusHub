import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { LogPomodoroSessionCommand, SessionDto } from '../models/session.model';
import { ApiResponse, PagedResult } from '../models/ApiResponse';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SessionService {
  private readonly http = inject(HttpClient);
  // private readonly todoService = inject(TodoService);

  public initialSessions: PagedResult<SessionDto> = {
    items: [],
    pageNumber: 1,
    pageSize: 10,
    totalCount: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  };
  public LogSession(command: LogPomodoroSessionCommand): Observable<ApiResponse<string>> {
    return this.http.post<string>('/sessions/log-session', command).pipe(
      map((response): ApiResponse<string> => {
        // this.todoService.IncrementSessionCount(command.ToDoTaskId);
        return { isSuccess: true, payload: response };
      }),
    );
  }
  public FetchTaskSessions(taskId: string): Observable<ApiResponse<SessionDto[]>> {
    return this.http.get<SessionDto[]>(`/sessions/${taskId}`).pipe(
      map((taskSessions): ApiResponse<SessionDto[]> => {
        return {
          isSuccess: true,
          payload: taskSessions,
        };
      }),
    );
  }
  public getTaskSessions(
    taskId: string,
    pageSize: number,
    pageNumber: number,
  ): Observable<ApiResponse<PagedResult<SessionDto>>> {
    const params = new HttpParams()
      .set('pageNumber', pageNumber.toString())
      .set('pageSize', pageSize.toString());
    return this.http.get<PagedResult<SessionDto>>(`/sessions/${taskId}`, { params: params }).pipe(
      map((response): ApiResponse<PagedResult<SessionDto>> => {
        return {
          isSuccess: true,
          payload: response,
        };
      }),
    );
  }
  public getAllSessions(
    pageSize: number,
    pageNumber: number,
  ): Observable<ApiResponse<PagedResult<SessionDto>>> {
    const params = new HttpParams()
      .set('pageNumber', pageNumber.toString())
      .set('pageSize', pageSize.toString());
    return this.http.get<PagedResult<SessionDto>>(`/sessions`, { params: params }).pipe(
      map((response) => {
        return {
          isSuccess: true,
          payload: response,
        };
      }),
    );
  }
  public getQuickSessions(
    pageNumber: number,
    pageSize: number,
  ): Observable<ApiResponse<PagedResult<SessionDto>>> {
    const params = new HttpParams()
      .set('pageSize', pageSize.toString())
      .set('pageNumber', pageNumber.toString());
    return this.http.get<PagedResult<SessionDto>>('/sessions/quick', { params: params }).pipe(
      map((sessions): ApiResponse<PagedResult<SessionDto>> => {
        return {
          isSuccess: true,
          payload: sessions,
        };
      }),
    );
  }
}
