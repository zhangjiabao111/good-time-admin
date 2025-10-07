import { request } from '@umijs/max';

// 城市配置数据类型
export interface CityConfig {
  id?: number;
  cityName: string;
  cityCode: string;
  cityDescription: string;
  isEnabled: boolean;
  createTime?: string;
  updateTime?: string;
}

// 城市配置API
export const cityConfigApi = {
  // 获取开放活动的城市列表
  getCityConfigList: (params?: any) => {
    return request<{
      data: CityConfig[];
      total: number;
    }>('/bossOfflineEvent/offlineCities', {
      method: 'GET',
      params,
    });
  },

  // 修改城市开放状态
  modifyCityStatus: (cityId: number, isEnabled: boolean) => {
    return request('/bossOfflineEvent/modifyOfflineCity', {
      method: 'POST',
      data: {
        cityId,
        isEnabled,
      },
    });
  },

  // 获取城市配置详情（如果需要单独获取城市信息）
  getCityConfigDetail: (id: number) => {
    return request<CityConfig>(`/bossOfflineEvent/detail/${id}`, {
      method: 'GET',
    });
  },

  // 创建城市配置（如果需要新增城市）
  createCityConfig: (data: Omit<CityConfig, 'id'>) => {
    return request<CityConfig>('/bossOfflineEvent/backEndCreate', {
      method: 'POST',
      data,
    });
  },

  // 更新城市配置（如果需要修改城市信息）
  updateCityConfig: (id: number, data: Partial<CityConfig>) => {
    return request<CityConfig>(`/bossOfflineEvent/backEndCreate`, {
      method: 'PUT',
      data: {
        id,
        ...data,
      },
    });
  },

  // 删除城市配置（如果需要删除城市）
  deleteCityConfig: (id: number) => {
    return request(`/bossOfflineEvent/backEndCreate/${id}`, {
      method: 'DELETE',
    });
  },

  // 批量更新城市配置状态
  batchUpdateStatus: (cityIds: number[], isEnabled: boolean) => {
    return Promise.all(
      cityIds.map((cityId) =>
        cityConfigApi.modifyCityStatus(cityId, isEnabled),
      ),
    );
  },

  // 获取启用的城市列表（用于其他模块）
  getEnabledCities: () => {
    return request<CityConfig[]>('/bossOfflineEvent/offlineCities', {
      method: 'GET',
      params: { isEnabled: true },
    });
  },
};
