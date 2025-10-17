import { request } from '@umijs/max';

// 批量上传文件响应类型
export interface BatchUploadResponse {
  urls: string[];
  successCount: number;
  failedCount: number;
}

// 消息详情响应类型
export interface MessageDetailResponse {
  id: number;
  title: string;
  content: string;
  type: string;
  status: string;
  createTime: string;
  updateTime: string;
  senderId: number;
  senderName: string;
  [key: string]: any;
}

// 后台分页查询参数
export interface BackendPageParams {
  current?: number;
  pageSize?: number;
  keyword?: string;
  status?: string;
  startTime?: string;
  endTime?: string;
  [key: string]: any;
}

// 后台分页查询响应
export interface BackendPageResponse<T = any> {
  data: T[];
  total: number;
  current: number;
  pageSize: number;
}

/**
 * 新接口服务类
 * 包含同事提供的最新接口
 */
export class NewApiService {
  /**
   * 批量上传文件
   * POST /user/files/batch-upload
   * 接口ID：356171442
   */
  static async batchUploadFiles(files: File[]): Promise<BatchUploadResponse> {
    const formData = new FormData();
    files.forEach((file, index) => {
      formData.append(`files`, file);
    });

    return request<BatchUploadResponse>('/user/files/batch-upload', {
      method: 'POST',
      data: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  }

  /**
   * 获取消息详情
   * GET /message/detail
   * 接口ID：362231628
   */
  static async getMessageDetail(id: number): Promise<MessageDetailResponse> {
    return request<MessageDetailResponse>('/message/detail', {
      method: 'GET',
      params: { id },
    });
  }

  /**
   * 后台分页查询
   * POST /user/backend/page
   * 接口ID：362232796
   */
  static async backendPageQuery<T = any>(
    params: BackendPageParams,
  ): Promise<BackendPageResponse<T>> {
    return request<BackendPageResponse<T>>('/user/backend/page', {
      method: 'POST',
      data: params,
    });
  }
}

export default NewApiService;
