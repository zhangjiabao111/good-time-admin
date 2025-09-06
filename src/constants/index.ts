export const DEFAULT_NAME = 'Umi Max';

// 资产类型枚举
export const ASSET_TYPES = {
  1: { text: '会员', color: 'blue' },
  2: { text: '缘石(系统代币)', color: 'gold' },
  3: { text: '心动次数', color: 'pink' },
} as const;

// 资产主类型选项
export const ASSET_TYPE_OPTIONS = [
  { label: '会员', value: 1 },
  { label: '缘石(系统代币)', value: 2 },
  { label: '心动次数', value: 3 },
];

// 资产子类型选项（根据主类型动态变化）
export const ASSET_SUB_TYPE_OPTIONS = {
  1: [
    // 会员
    { label: '月卡', value: 'monthly' },
    { label: '季卡', value: 'quarterly' },
    { label: '年卡', value: 'yearly' },
  ],
  2: [
    // 缘石
    { label: '礼包', value: 'gift' },
    { label: '充值', value: 'recharge' },
    { label: '活动', value: 'activity' },
  ],
  3: [
    // 心动次数
    { label: '单次', value: 'single' },
    { label: '套餐', value: 'package' },
    { label: '限时', value: 'limited' },
  ],
};
