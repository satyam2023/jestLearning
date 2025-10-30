interface IAxiosResponse<T> extends ApiResponse {
  data?: T;
}

interface ApiResponse {
  isSuccess: boolean;
  errors?: IError;
}

interface IError {
  error: string;
}
