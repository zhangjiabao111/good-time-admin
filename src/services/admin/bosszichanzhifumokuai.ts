// @ts-ignore
/* eslint-disable */
import { request } from '@umijs/max';
const BASE_URL = 'http://yuanshix.top:18083';

/** 增加资产 POST /boss/payment/product/add */
export async function postAdd(
  body: BOSS.ProductAddRequest,
  options?: { [key: string]: any },
) {
  return request<BOSS.RBoolean>(`${BASE_URL}/boss/payment/product/add`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

/** 资产列表(分页) POST /boss/payment/product/list */
export async function postList(
  body: BOSS.ProductListRequest,
  options?: { [key: string]: any },
) {
  return request<BOSS.RIPageProductDTO>(
    `${BASE_URL}/boss/payment/product/list`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      data: body,
      ...(options || {}),
    },
  );
}

/** 资产更新 POST /boss/payment/product/update */
export async function postUpdate(
  body: BOSS.ProductUpdateRequest,
  options?: { [key: string]: any },
) {
  return request<BOSS.RBoolean>(`${BASE_URL}/boss/payment/product/update`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}
