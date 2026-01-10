import { DepartmentInfo, MemberInfo } from '@/types/asset';
import type { BaseResponse } from '@/types/response';
import { request } from '@umijs/max';
const BASE_URL = '';

interface MemberListRequest {
  pageNo?: number;
  pageSize?: number;
  name?: string;
  departmentId?: string;
}

interface MemberListResponse extends BaseResponse {
  data?: {
    records: MemberInfo[];
    total: number;
    size: number;
    current: number;
  };
}

export async function postList(
  body: MemberListRequest,
  options?: { [key: string]: any },
) {
  return request<MemberListResponse>(`${BASE_URL}/user/inner/page`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

interface GetDepartmentListResponse extends BaseResponse {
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

interface AddMemberParams {
  name?: string;
  username?: string;
  password?: string;
  departmentId?: string;
}
interface AddMemberResponse extends BaseResponse {
  data?: null;
}
export async function addMember(
  body: AddMemberParams,
  options?: { [key: string]: any },
) {
  return request<AddMemberResponse>(`${BASE_URL}/user/inner/add`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

interface GetMemberByIdResponse extends BaseResponse {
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

interface UpdateMemberParams {
  id: number;
  name?: string;
  username?: string;
  password?: string;
  departmentId?: string;
  enabled?: boolean;
  status?: 0 | 1 | 2;
}
interface UpdateMemberResponse extends BaseResponse {
  data?: null;
}

export async function updateMember(
  body: UpdateMemberParams,
  options?: { [key: string]: any },
) {
  return request<UpdateMemberResponse>(`${BASE_URL}/user/inner/update`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

interface DeleteMemberResponse extends BaseResponse {
  data?: null;
}
export async function deleteMember(
  id: string,
  options?: { [key: string]: any },
) {
  return request<DeleteMemberResponse>(`${BASE_URL}/user/inner/del/${id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
    ...(options || {}),
  });
}

interface AddExtraPermissionForMemberResponse extends BaseResponse {
  data?: null;
}

interface AddExtraPermissionForMemberParams {
  [key: string]: {
    [key: string]: {
      view: boolean | null;
      edit: boolean | null;
    };
  };
}

export async function addExtraPermissionForMember(
  userId: string,
  body: AddExtraPermissionForMemberParams,
  options?: { [key: string]: any },
) {
  return request<AddExtraPermissionForMemberResponse>(
    `${BASE_URL}/user/inner/${userId}/permission`,
    {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      data: body,
      ...(options || {}),
    },
  );
}

interface DeleteExtraPermissionForMemberResponse extends BaseResponse {
  data?: null;
}
export async function deleteExtraPermissionForMember(
  userId: string,
  options?: { [key: string]: any },
) {
  return request<DeleteExtraPermissionForMemberResponse>(
    `${BASE_URL}/user/inner/${userId}/permission`,
    {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      ...(options || {}),
    },
  );
}
