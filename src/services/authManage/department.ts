import { request } from '@umijs/max';
const BASE_URL = '';

/** 增加 POST /boss/user/role/add */
export async function postAdd(
  body: BOSS.ProductAddRequest,
  options?: { [key: string]: any },
) {
  return request<BOSS.RBoolean>(`${BASE_URL}/boss/user/role/add`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

/** 列表(分页) POST /boss/user/role/page */
export async function postList(
  body: BOSS.ProductListRequest,
  options?: { [key: string]: any },
) {
  return request<BOSS.RIPageProductDTO>(`${BASE_URL}/boss/user/role/page`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

/** 更新 POST /boss/user/role/update */
export async function postUpdate(
  body: BOSS.ProductUpdateRequest,
  options?: { [key: string]: any },
) {
  return request<BOSS.RBoolean>(`${BASE_URL}/boss/user/role/update`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}
