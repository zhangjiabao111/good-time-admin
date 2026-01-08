// 资产相关类型定义

// 资产类型枚举
export type AssetType = 1 | 2 | 3;

// 资产子类型
export type AssetSubType =
  | 'monthly'
  | 'quarterly'
  | 'yearly'
  | 'gift'
  | 'recharge'
  | 'activity'
  | 'single'
  | 'package'
  | 'limited';

// 资产信息接口
export interface AssetInfo {
  productId?: string;
  name: string;
  type: AssetType;
  subType: AssetSubType;
  price: number;
  minNum: number;
  maxNum: number;
  description: string;
  logoUrl: string;
  validDays: number;
}

// 资产列表请求参数
export interface AssetListParams {
  pageNo: number;
  pageSize: number;
  name?: string;
  type?: AssetType;
  subType?: AssetSubType;
}

// 资产列表响应
export interface AssetListResponse {
  records: AssetInfo[];
  total: number;
  current: number;
  size: number;
}

// 新增资产请求参数
export interface CreateAssetParams {
  name: string;
  type: AssetType;
  subType: AssetSubType;
  price: number;
  minNum: number;
  maxNum: number;
  description: string;
  logoUrl: string;
  validDays: number;
}

// 更新资产请求参数
export interface UpdateAssetParams extends CreateAssetParams {
  productId: string;
}

type PermsJson = {
  [key: string]: {
    [key: string]: {
      view: boolean;
      edit: boolean;
    };
  };
};
// 部门列表info
export interface DepartmentInfo {
  id: number;
  name: string;
  status: 0 | 1 | 2;
  createTime: string;
  updateTime: string;
  functionDescription: string;
  permsJson: PermsJson;
  [key: string]: any;
}

export interface MemberInfo {
  id: number;
  name: string;
  username: string;
  mobile: string;
  status: 0 | 1 | 2;
  lastLoginTime: string;
  permsJson: PermsJson;
  departmentId: string;
  departmentName: string;
  roleIds: number[];
  roleNames: string[];
  email: string;
}

export interface AddDepartmentParams {
  name: string;
  functionDescription: string;
  status: 0 | 1 | 2;
}
