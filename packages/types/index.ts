import { Team, Player, Tournament, PointCategory, PointEvent, Season } from "@repo/db";

export type { Team, Player, Tournament, PointCategory, PointEvent, Season };

export interface ApiSuccessResponse<T> {
  data: T;
  error: null;
}

export interface ApiErrorResponse {
  data: null;
  error: string;
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;
