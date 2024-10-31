export interface PaginatedRequest {
  page: number;
  limit: number;
  sort?: {
    field: string;
    order: 'ASC' | 'DESC'
  }
  filter?: string
}

export interface PaginatedList<T> {
  rows: Array<T>;
  count: number;
  totalCount?: number
  isReached?: boolean
  reset?: boolean
  message?: string
}
