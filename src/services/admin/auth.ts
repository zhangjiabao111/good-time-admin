// @ts-ignore
/* eslint-disable */
import { request } from '@umijs/max';
const BASE_URL = '';

export async function authLogin(body: any) {
  return request<any>(`${BASE_URL}/user/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
  });
}
