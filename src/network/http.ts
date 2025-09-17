type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
type QueryParams = Record<string, string | number | boolean>;

interface RequestOptions {
  headers?: HeadersInit;
  body?: unknown;
  queryParams?: QueryParams;
}

function buildUrl(url: string, queryParams?: QueryParams): string {
  if (!queryParams) return url;

  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(queryParams)) {
    query.append(key, value.toString());
  }

  return `${url}?${query.toString()}`;
}

async function httpRequest<T>(
  method: HttpMethod,
  url: string,
  options: RequestOptions = {}
): Promise<T> {
  const fullUrl = buildUrl(url, options.queryParams);

  const response = await fetch(fullUrl, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    body: ['GET', 'DELETE'].includes(method)
      ? undefined
      : JSON.stringify(options.body)
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`HTTP error ${response.status}: ${errorText}`);
  }

  return response.json();
}

export const Http = {
  get: <T>(url: string, options?: RequestOptions) =>
    httpRequest<T>('GET', url, options),
  post: <T>(url: string, options?: RequestOptions) =>
    httpRequest<T>('POST', url, options),
  put: <T>(url: string, options?: RequestOptions) =>
    httpRequest<T>('PUT', url, options),
  patch: <T>(url: string, options?: RequestOptions) =>
    httpRequest<T>('PATCH', url, options),
  delete: <T>(url: string, options?: RequestOptions) =>
    httpRequest<T>('DELETE', url, options)
};
