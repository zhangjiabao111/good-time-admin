// @ts-ignore
/* eslint-disable */
import { request } from '@umijs/max';

const BASE_URL = 'https://localhost:18085';

/** 批量上传文件 POST /user/files/batch-upload */
export async function postBatchUpload(
  body: FormData,
  options?: { [key: string]: any },
) {
  return request<string[]>(`${BASE_URL}/user/files/batch-upload`, {
    method: 'POST',
    headers: {
      // 不设置Content-Type，让浏览器自动设置multipart/form-data
    },
    data: body,
    ...(options || {}),
  });
}
