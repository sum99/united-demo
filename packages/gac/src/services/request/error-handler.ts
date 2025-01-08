import RequestException from 'gac/src/services/request/request-exception';

const ErrorHandler = (error: any) => {
  let data = error?.response?.data;

  if (error.response) {
    switch (error.response.status) {
      case 403:
      case 422:
        data = error?.response?.data.data;
        data.message = error?.response?.data?.errors[Object.keys(error?.response?.data?.errors)[0]][0]
                    ?? error?.response?.data?.errors;

        if (Object.keys(error?.response?.data?.errors).length > 1) {
          data.message += ` (and ${Object.keys(data.error).length - 1} more error)`;
        }
        break;
      case 401:
        if (typeof window !== 'undefined' && window.localStorage) {
          localStorage.removeItem('token');
        }
        data.message = data.message ?? 'User not logged in!';
        break;
      case 404:
        data = error.response.data;
        break;
      case 429:
        data.response.data.message = 'Too many requests!';
        data = error.response.data;
        break;
      default:
        break;
    }
    console.error(error);

    return Promise.reject(
      new RequestException(
        error.response.data?.message,
        error.response.status,
        data,
      ),
    );
  }

  console.error(error);

  return Promise.reject(new RequestException(
    (error?.message ?? error?.name),
    500,
    {},
  ));
};
export default ErrorHandler;
