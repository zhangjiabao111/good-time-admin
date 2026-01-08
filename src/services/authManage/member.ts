import { DepartmentInfo, MemberInfo } from '@/types/asset';
import { request } from '@umijs/max';
const BASE_URL = '';

interface MemberListRequest {
  pageNo: number;
  pageSize: number;
  name: string;
  departmentId: string;
}

export async function postList(
  body: MemberListRequest,
  options?: { [key: string]: any },
) {
  return request<BOSS.RIPageProductDTO>(`${BASE_URL}/user/inner/page`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

interface GetDepartmentListResponse {
  code?: number;
  msg?: string;
  data?: DepartmentInfo[];
}
export async function getDepartmentList(options?: { [key: string]: any }) {
  return request<GetDepartmentListResponse>(`${BASE_URL}/user/dept/list`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    ...(options || {}),
  });
}

export async function addMember(body: any, options?: { [key: string]: any }) {
  return request<BOSS.RBoolean>(`${BASE_URL}/user/inner/add`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

interface GetMemberByIdResponse {
  code?: number;
  msg?: string;
  data?: MemberInfo;
}

export async function getMemberById(
  id: string,
  options?: { [key: string]: any },
) {
  return request<GetMemberByIdResponse>(`${BASE_URL}/user/inner/get/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    ...(options || {}),
  });
}

export async function updateMember(
  body: any,
  options?: { [key: string]: any },
) {
  return request<BOSS.RBoolean>(`${BASE_URL}/user/inner/update`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

export async function deleteMember(
  id: string,
  options?: { [key: string]: any },
) {
  return request<BOSS.RBoolean>(`${BASE_URL}/user/inner/del/${id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
    ...(options || {}),
  });
}

export async function addExtraPermissionForMember(
  userId: string,
  body: any,
  options?: { [key: string]: any },
) {
  return request<BOSS.RBoolean>(`${BASE_URL}/user/inner/${userId}/permission`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

export async function deleteExtraPermissionForMember(
  userId: string,
  options?: { [key: string]: any },
) {
  return request<BOSS.RBoolean>(`${BASE_URL}/user/inner/${userId}/permission`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
    ...(options || {}),
  });
}
