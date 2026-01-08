import { DepartmentInfo } from '@/types/asset';
import { request } from '@umijs/max';
const BASE_URL = '';

/** 增加 POST /user/dept/add */
export async function postAdd(body: any, options?: { [key: string]: any }) {
  return request<BOSS.RBoolean>(`${BASE_URL}/user/dept/add`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

export async function postList(
  body: BOSS.ProductListRequest,
  options?: { [key: string]: any },
) {
  return request<BOSS.RIPageProductDTO>(`${BASE_URL}/user/dept/page`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

interface UpdateDepartmentParams {
  id: number;
  name?: string;
  functionDescription?: string;
  status: 0 | 1 | 2;
  permsJson?: string;
}
/** 更新 PUT /user/dept/update */
export async function putUpdate(
  body: UpdateDepartmentParams,
  options?: { [key: string]: any },
) {
  return request<BOSS.RBoolean>(`${BASE_URL}/user/dept/update`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

interface GetDepartmentByIdResponse {
  code?: number;
  msg?: string;
  data?: DepartmentInfo;
}

export async function getDepartmentById(
  id: string,
  options?: { [key: string]: any },
) {
  return request<GetDepartmentByIdResponse>(`${BASE_URL}/user/dept/get/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    ...(options || {}),
  });
}

export async function deleteDepartment(id: number) {
  return request<BOSS.RBoolean>(`${BASE_URL}/user/dept/del/${id}`, {
    method: 'DELETE',
  });
}
