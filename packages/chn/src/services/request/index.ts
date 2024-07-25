import querystring from 'qs';
import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import RequestException from 'gac/src/services/request/request-exception';
import { RequestOptions } from './request';
import ErrorHandler from './error-handler';
import response from './response';

const getContentType = (options: RequestOptions): string => {
  switch (options.requestType) {
    case 'json':
      return 'application/json';
    case 'custom':
      return options.customDataType ?? '';
    default:
      return 'application/x-www-form-urlencoded';
  }
};

function getRequestParams(options: RequestOptions) {
  if (options.method === 'GET') {
    return options.data;
  }

  return undefined;
}

const getData = (options: RequestOptions) => {
  switch (options.requestType) {
    case 'json':
      return JSON.stringify(options.data);
    case 'param':
      return options.data;
    case 'form-data':
      return querystring.stringify(options.data);
    default:
      return options.data;
  }
};

const getService = async (options: RequestOptions): Promise<AxiosInstance> => {
  let headers = {
    'Access-Control-Allow-Origin': '*',
    'Content-Type': getContentType(options),
  };

  if (!options?.noAuth) {
    const token = localStorage.getItem('token');
    const bookerToken = localStorage.getItem('booker-token');
    headers = {
      ...headers,
      ...{
        Authorization: `Bearer ${token}`,
        'X-Booker-Auth': `Bearer ${bookerToken}`,
        'X-Tenant-Id': process.env.NEXT_PUBLIC_TENANT_ID,
      },
    };
  }

  if (options.headers) {
    headers = { ...headers, ...options.headers };
  }

  const baseURL = `${process.env.NEXT_PUBLIC_URL}`;

  const service = axios.create({
    headers,
    baseURL,
  });

  service.interceptors.response.use(
    options?.responseCallback ?? response,
    (error) => ErrorHandler(error),
  );

  return service;
};

const request = async (options: RequestOptions): Promise<AxiosResponse> => {
  if (!options.path && !options.route) {
    throw new RequestException(
      'Path or route should be present!',
      400,
      [],
    );
  }

  if (options.path && options.route) {
    throw new RequestException(
      'Only on of path or route should be present!',
      400,
      [],
    );
  }

  const url = options.route ?? `/api/app/${options.path}`;
  const service = await getService(options);

  const config: AxiosRequestConfig = {
    method: options.method,
    url,
    responseType: options.responseType ?? 'json',
    data: getData(options),
    params: getRequestParams(options),
  };

  if (options.signal) {
    config.signal = options.signal;
  }

  return service.request(config);
};

export default request;

export const controller = () => new AbortController();
