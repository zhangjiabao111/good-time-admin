// @ts-ignore
/* eslint-disable */
import { BaseResponse } from '@/types/response';
import { request } from '@umijs/max';

const BASE_URL = '';

interface BatchUploadResponse extends BaseResponse {
  data: string[];
  success: boolean;
}

/** 批量上传文件 POST /user/files/batch-upload */
export async function postBatchUpload(
  body: FormData,
  options?: { [key: string]: any },
) {
  return request<BatchUploadResponse>(`${BASE_URL}/boss/files/batch-upload`, {
    method: 'POST',
    headers: {
      // 不设置Content-Type，让浏览器自动设置multipart/form-data
    },
    data: body,
    ...(options || {}),
  });
}
