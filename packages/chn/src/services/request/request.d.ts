import * as H from 'history';
import { AxiosRequestConfig, AxiosResponse, ResponseType } from 'axios';
import { RouterName } from './route-names';

type HttpMethod = 'GET' | 'HEAD' | 'POST' | 'PATCH' | 'PUT' | 'OPTIONS' | 'DELETE';

interface Route {
    uri: string;
    methods: HttpMethod[];
    domain?: string | null;
}

export interface Config {
    routes: Record<string, Route>;
    url: string;
    port?: number | null;
    location?: H.Location;
    defaults: Record<string, string | number>;
}

interface Routable {
    id: number | string;
}

export interface RouteParams {
    [key: string]: Routable | string | number | boolean;
}

declare module 'ziggy-js' {
    export default function route(
        name: RouterName,
        params?: RouteParams,
        absolute?: boolean,
        config?: Config,
    ): string;
}

export type RequestDataType =
    | 'json'
    | 'form-data'
    | 'param'
    | 'custom'
    | 'blob';

interface RequestOptionsInterface extends AxiosRequestConfig {
    route?: string | undefined;
    path?: string | undefined;
    requestType?: RequestDataType;
    responseType?: ResponseType;
    data?: object | any[];
    customDataType?: string;
    headers?: object;
    responseCallback?: (data: AxiosResponse) => any;
    noAuth?: boolean;
}

type ConditionalRequestOptions<T> = T extends { route?: any; path: any }
    ? never
    : T;

export type RequestOptions = ConditionalRequestOptions<RequestOptionsInterface>;
