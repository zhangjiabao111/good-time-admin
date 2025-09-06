declare namespace BOSS {
  type IPageProductDTO = {
    records?: ProductDTO[];
    total?: number;
    size?: number;
    current?: number;
    orders?: OrderItem[];
    optimizeCountSql?: boolean;
    searchCount?: boolean;
    optimizeJoinOfCountSql?: boolean;
    maxLimit?: number;
    countId?: string;
    pages?: number;
  };

  type OrderItem = {
    column?: string;
    asc?: boolean;
  };

  type ProductAddRequest = {
    /** 资产名称(会展示给用户) */
    name?: string;
    /** 资产主类型
1. 会员
2. 缘石(系统代币)
3. 心动次数 */
    type?: number;
    /** 资产子类型
11 会员-1个月
12 会员-3个月
13 会员-6个月
14 会员-12个月 */
    subType?: number;
    /** 资产单价，单位分 */
    price?: number;
    /** 单次最少可购买数量 */
    minNum?: number;
    /** 单次最多可购买数量 */
    maxNum?: number;
    /** 资产描述 */
    description?: string;
    /** 资产logo */
    logoUrl?: string;
    /** 有效时长 */
    validDays?: number;
    /** 创建人 */
    creator?: string;
  };

  type ProductDTO = {
    /** 资产id */
    productId?: string;
    /** 资产名称(会展示给用户) */
    name?: string;
    /** 资产主类型
1. 会员
2. 缘石(系统代币)
3. 心动次数 */
    type?: number;
    /** 资产子类型
11 会员-1个月
12 会员-3个月
13 会员-6个月
14 会员-12个月 */
    subType?: number;
    /** 资产单价，单位分 */
    price?: number;
    /** 单次最少可购买数量 */
    minNum?: number;
    /** 单次最多可购买数量 */
    maxNum?: number;
    /** 资产描述 */
    description?: string;
    /** 资产logo */
    logoUrl?: string;
    /** 有效时长 */
    validDays?: number;
    /** 创建人 */
    creator?: string;
    /** 更新人 */
    updater?: string;
  };

  type ProductListRequest = {
    /** 资产id(搜索条件，精确匹配) */
    productId?: string;
    /** 资产名称 (搜索条件，模糊匹配) */
    name?: string;
    /** 资产主类型 (搜索条件，精确匹配)
1. 会员
2. 缘石(系统代币)
3. 心动次数 */
    type?: number;
    /** 资产子类型 (搜索条件，精确匹配)
11 会员-1个月
12 会员-3个月
13 会员-6个月
14 会员-12个月 */
    subType?: number;
    /** 分页 页码 从1开始 */
    pageNo?: number;
    /** 分页 每页数量 */
    pageSize?: number;
  };

  type ProductUpdateRequest = {
    productId?: string;
    /** 资产名称(会展示给用户) */
    name?: string;
    /** 资产单价，单位分 */
    price?: number;
    /** 单次最少可购买数量 */
    minNum?: number;
    /** 单次最多可购买数量 */
    maxNum?: number;
    /** 资产描述 */
    description?: string;
    /** 资产logo */
    logoUrl?: string;
    /** 有效时长 */
    validDays?: number;
    /** 更新人 */
    updater?: string;
  };

  type RBoolean = {
    code?: number;
    msg?: string;
    data?: boolean;
  };

  type RIPageProductDTO = {
    code?: number;
    msg?: string;
    data?: IPageProductDTO;
  };
}
