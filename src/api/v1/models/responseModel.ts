export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  pagination?: PaginationMeta;
}

export const successResponse = <T>(
  message: string,
  data?: T,
  pagination?: PaginationMeta,
): ApiResponse<T> => ({
  success: true,
  message,
  ...(data !== undefined ? { data } : {}),
  ...(pagination ? { pagination } : {}),
});

export class ApiError extends Error {
  constructor(
    public statusCode: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}