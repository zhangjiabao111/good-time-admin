import { DepartmentInfo } from '@/types/asset';
import type { BaseResponse } from '@/types/response';
import { request } from '@umijs/max';
const BASE_URL = '';

export interface AddDepartmentParams {
  name: string;
  status: 0 | 1 | 2;
  functionDescription?: string;
  parentId?: number;
  permsJson?: string;
}
interface AddDepartmentResponse extends BaseResponse {
  data?: null;
}

export async function addDepartment(
  body: AddDepartmentParams,
  options?: { [key: string]: any },
) {
  return request<AddDepartmentResponse>(`${BASE_URL}/user/dept/add`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

interface PostListParams {
  pageNo?: number;
  pageSize?: number;
  name?: string;
  parentId?: number;
}

interface PostListResponse extends BaseResponse {
  data?: {
    records: DepartmentInfo[];
    total: number;
    size: number;
    current: number;
  };
}
export async function postList(
  body: PostListParams,
  options?: { [key: string]: any },
) {
  return request<PostListResponse>(`${BASE_URL}/user/dept/page`, {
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
  name: string;
  status: 0 | 1 | 2;
  parentId?: number;
  functionDescription?: string;
  permsJson?: string;
}

interface UpdateDepartmentResponse extends BaseResponse {
  data?: null;
}

export async function updateDepartment(
  body: UpdateDepartmentParams,
  options?: { [key: string]: any },
) {
  return request<UpdateDepartmentResponse>(`${BASE_URL}/user/dept/update`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

interface GetDepartmentByIdResponse extends BaseResponse {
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

interface DeleteDepartmentResponse extends BaseResponse {
  data?: null;
}
export async function deleteDepartment(id: number) {
  return request<DeleteDepartmentResponse>(`${BASE_URL}/user/dept/del/${id}`, {
    method: 'DELETE',
  });
}
