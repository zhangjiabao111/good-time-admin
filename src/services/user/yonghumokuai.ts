// @ts-ignore
/* eslint-disable */
import { request } from '@umijs/max';
const BASE_URL = 'http://yuanshix.top:18081';

/** 上传多个图片 POST /user/images/update */
export async function postUserImagesUpdate(
  body: USER.FileUploadArrayRequest,
  options?: { [key: string]: any },
) {
  return request<string[]>(`${BASE_URL}/user/images/update`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}
