import { map, Observable } from 'rxjs';
import {ApiResponse, PagedResult} from '../models/ApiResponse';
import {ToDoTaskDto} from '../models/todo.model';
import {ActivatedRoute} from '@angular/router';
import { RouteDataKey } from '../constants/route.constants';
import {SessionDto} from '../models/session.model';

export function getResolvedSingleTaskStream(
  route: ActivatedRoute,
  dataKey: RouteDataKey,
  fallbackPayload: ToDoTaskDto
): Observable<ToDoTaskDto>{
  return route.data.pipe(
    map((routeData) =>{
      const data = routeData[dataKey] as ApiResponse<ToDoTaskDto> | undefined;
      return data?.isSuccess && data.payload ? data.payload : fallbackPayload;
    })
  );
}
export function getResolvedTasksStream(
  route: ActivatedRoute,
  dataKey: RouteDataKey,
  fallbackPayload: PagedResult<ToDoTaskDto>
): Observable<ApiResponse<PagedResult<ToDoTaskDto>>>{
  return route.data.pipe(
    map((routeData) => {
      return routeData[dataKey] ?? {isSuccess: true, payload: fallbackPayload};
    })
  );
}

export function getResolvedSessionsStream(
  route: ActivatedRoute,
  dataKey: RouteDataKey,
  fallbackPayload: PagedResult<SessionDto>,
): Observable<ApiResponse<PagedResult<SessionDto>>> {
  return route.data.pipe(
    map((routeData) => {
        return routeData[dataKey] ?? { isSuccess: true, payload: fallbackPayload };
    })
  );
}
