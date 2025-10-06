import { Request, Response } from 'express';

// 模拟城市配置数据
let cityConfigs = [
  {
    id: 1,
    cityName: '北京',
    cityCode: 'BJ',
    cityDescription: '首都北京，政治文化中心，线下活动丰富多样',
    isEnabled: true,
    createTime: '2024-01-01 10:00:00',
    updateTime: '2024-01-01 10:00:00',
  },
  {
    id: 2,
    cityName: '上海',
    cityCode: 'SH',
    cityDescription: '国际大都市，经济金融中心，活动资源丰富',
    isEnabled: true,
    createTime: '2024-01-01 10:00:00',
    updateTime: '2024-01-01 10:00:00',
  },
  {
    id: 3,
    cityName: '深圳',
    cityCode: 'SZ',
    cityDescription: '科技创新之城，年轻活力，线下活动活跃',
    isEnabled: false,
    createTime: '2024-01-01 10:00:00',
    updateTime: '2024-01-01 10:00:00',
  },
];

let nextId = 4;

// 获取城市配置列表
export const getCityConfigs = (req: Request, res: Response) => {
  const { page = 1, pageSize = 10, cityName, isEnabled } = req.query;

  let filteredData = [...cityConfigs];

  // 按城市名称筛选
  if (cityName) {
    filteredData = filteredData.filter((item) =>
      item.cityName.includes(cityName as string),
    );
  }

  // 按状态筛选
  if (isEnabled !== undefined) {
    filteredData = filteredData.filter(
      (item) => item.isEnabled === (isEnabled === 'true'),
    );
  }

  const start = (Number(page) - 1) * Number(pageSize);
  const end = start + Number(pageSize);
  const data = filteredData.slice(start, end);

  res.json({
    success: true,
    data,
    total: filteredData.length,
  });
};

// 获取城市配置详情
export const getCityConfigDetail = (req: Request, res: Response) => {
  const { id } = req.params;
  const cityConfig = cityConfigs.find((item) => item.id === Number(id));

  if (!cityConfig) {
    return res.status(404).json({
      success: false,
      message: '城市配置不存在',
    });
  }

  res.json({
    success: true,
    data: cityConfig,
  });
};

// 创建城市配置
export const createCityConfig = (req: Request, res: Response) => {
  const { cityName, cityCode, cityDescription, isEnabled } = req.body;

  // 检查城市代码是否重复
  const existingCity = cityConfigs.find((item) => item.cityCode === cityCode);
  if (existingCity) {
    return res.status(400).json({
      success: false,
      message: '城市代码已存在',
    });
  }

  const newCityConfig = {
    id: nextId++,
    cityName,
    cityCode,
    cityDescription,
    isEnabled: isEnabled ?? true,
    createTime: new Date().toISOString().replace('T', ' ').substring(0, 19),
    updateTime: new Date().toISOString().replace('T', ' ').substring(0, 19),
  };

  cityConfigs.push(newCityConfig);

  res.json({
    success: true,
    data: newCityConfig,
    message: '创建成功',
  });
};

// 更新城市配置
export const updateCityConfig = (req: Request, res: Response) => {
  const { id } = req.params;
  const { cityName, cityCode, cityDescription, isEnabled } = req.body;

  const cityConfigIndex = cityConfigs.findIndex(
    (item) => item.id === Number(id),
  );
  if (cityConfigIndex === -1) {
    return res.status(404).json({
      success: false,
      message: '城市配置不存在',
    });
  }

  // 检查城市代码是否重复（排除当前记录）
  const existingCity = cityConfigs.find(
    (item) => item.cityCode === cityCode && item.id !== Number(id),
  );
  if (existingCity) {
    return res.status(400).json({
      success: false,
      message: '城市代码已存在',
    });
  }

  cityConfigs[cityConfigIndex] = {
    ...cityConfigs[cityConfigIndex],
    cityName,
    cityCode,
    cityDescription,
    isEnabled,
    updateTime: new Date().toISOString().replace('T', ' ').substring(0, 19),
  };

  res.json({
    success: true,
    data: cityConfigs[cityConfigIndex],
    message: '更新成功',
  });
};

// 删除城市配置
export const deleteCityConfig = (req: Request, res: Response) => {
  const { id } = req.params;
  const cityConfigIndex = cityConfigs.findIndex(
    (item) => item.id === Number(id),
  );

  if (cityConfigIndex === -1) {
    return res.status(404).json({
      success: false,
      message: '城市配置不存在',
    });
  }

  cityConfigs.splice(cityConfigIndex, 1);

  res.json({
    success: true,
    message: '删除成功',
  });
};

// 批量更新状态
export const batchUpdateStatus = (req: Request, res: Response) => {
  const { ids, isEnabled } = req.body;

  if (!Array.isArray(ids) || ids.length === 0) {
    return res.status(400).json({
      success: false,
      message: '请选择要更新的城市',
    });
  }

  const updateTime = new Date()
    .toISOString()
    .replace('T', ' ')
    .substring(0, 19);

  cityConfigs = cityConfigs.map((item) => {
    if (ids.includes(item.id)) {
      return {
        ...item,
        isEnabled,
        updateTime,
      };
    }
    return item;
  });

  res.json({
    success: true,
    message: '批量更新成功',
  });
};

// 获取启用的城市列表
export const getEnabledCities = (req: Request, res: Response) => {
  const enabledCities = cityConfigs.filter((item) => item.isEnabled);

  res.json({
    success: true,
    data: enabledCities,
  });
};
