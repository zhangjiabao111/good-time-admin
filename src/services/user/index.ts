// @ts-ignore
/* eslint-disable */
// API 更新时间：
// API 唯一标识：
import { request } from '@umijs/max';
import * as batchUpload from './batchUpload';
import * as yonghumokuai from './yonghumokuai';

// 后台分页查询参数
export interface BackendPageParams {
  current?: number;
  pageSize?: number;
  keyword?: string;
  status?: string;
  startTime?: string;
  endTime?: string;
}

// 后台分页查询响应
export interface BackendPageResponse {
  data: any[];
  total: number;
  current: number;
  pageSize: number;
}

// 用户服务类
export class UserService {
  // 后台分页查询
  static async backendPage(
    params: BackendPageParams,
  ): Promise<BackendPageResponse> {
    return request('/user/backend/page', {
      method: 'POST',
      data: params,
    });
  }
}

export default {
  yonghumokuai,
  batchUpload,
  UserService,
};
