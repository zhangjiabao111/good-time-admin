import {
  PageContainer,
  ProForm,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { request, useNavigate } from '@umijs/max';
import { Card, Space, message } from 'antd';
import React, { useState } from 'react';

// 城市配置数据类型
interface CityConfig {
  id?: number;
  cityName: string;
  cityCode: string;
  cityDescription: string;
  isEnabled: boolean;
  createTime?: string;
  updateTime?: string;
}

// 预定义的城市列表（使用区号）
const CITY_OPTIONS = [
  { label: '北京 (010)', value: '010', name: '北京' },
  { label: '上海 (021)', value: '021', name: '上海' },
  { label: '广州 (020)', value: '020', name: '广州' },
  { label: '深圳 (0755)', value: '0755', name: '深圳' },
  { label: '杭州 (0571)', value: '0571', name: '杭州' },
  { label: '南京 (025)', value: '025', name: '南京' },
  { label: '苏州 (0512)', value: '0512', name: '苏州' },
  { label: '成都 (028)', value: '028', name: '成都' },
  { label: '重庆 (023)', value: '023', name: '重庆' },
  { label: '武汉 (027)', value: '027', name: '武汉' },
  { label: '西安 (029)', value: '029', name: '西安' },
  { label: '天津 (022)', value: '022', name: '天津' },
  { label: '青岛 (0532)', value: '0532', name: '青岛' },
  { label: '大连 (0411)', value: '0411', name: '大连' },
  { label: '厦门 (0592)', value: '0592', name: '厦门' },
  { label: '福州 (0591)', value: '0591', name: '福州' },
  { label: '济南 (0531)', value: '0531', name: '济南' },
  { label: '郑州 (0371)', value: '0371', name: '郑州' },
  { label: '长沙 (0731)', value: '0731', name: '长沙' },
  { label: '南昌 (0791)', value: '0791', name: '南昌' },
  { label: '合肥 (0551)', value: '0551', name: '合肥' },
  { label: '石家庄 (0311)', value: '0311', name: '石家庄' },
  { label: '太原 (0351)', value: '0351', name: '太原' },
  { label: '呼和浩特 (0471)', value: '0471', name: '呼和浩特' },
  { label: '沈阳 (024)', value: '024', name: '沈阳' },
  { label: '长春 (0431)', value: '0431', name: '长春' },
  { label: '哈尔滨 (0451)', value: '0451', name: '哈尔滨' },
  { label: '昆明 (0871)', value: '0871', name: '昆明' },
  { label: '贵阳 (0851)', value: '0851', name: '贵阳' },
  { label: '南宁 (0771)', value: '0771', name: '南宁' },
  { label: '海口 (0898)', value: '0898', name: '海口' },
  { label: '兰州 (0931)', value: '0931', name: '兰州' },
  { label: '西宁 (0971)', value: '0971', name: '西宁' },
  { label: '银川 (0951)', value: '0951', name: '银川' },
  { label: '乌鲁木齐 (0991)', value: '0991', name: '乌鲁木齐' },
  { label: '拉萨 (0891)', value: '0891', name: '拉萨' },
];

const CityCreatePage: React.FC = () => {
  const navigate = useNavigate();
  const [form] = ProForm.useForm();
  const [, setSelectedCityCode] = useState<string>('');

  // 保存城市配置
  const handleSave = async (values: CityConfig) => {
    try {
      await request('/bossOfflineEvent/offlineCities', {
        method: 'POST',
        data: values,
      });
      message.success('城市配置创建成功');
      navigate('/operation/cityConfig');
    } catch (error) {
      message.error('城市配置创建失败');
    }
  };

  // 处理返回操作
  const handleBack = () => {
    navigate('/operation/cityConfig');
  };

  // 处理城市选择变化
  const handleCityChange = (value: string) => {
    const selectedCity = CITY_OPTIONS.find((city) => city.value === value);
    if (selectedCity) {
      setSelectedCityCode(selectedCity.value);
      form.setFieldsValue({
        cityCode: selectedCity.value,
        cityName: selectedCity.name,
      });
    }
  };

  return (
    <PageContainer title="新增城市配置" onBack={handleBack}>
      <Card>
        <ProForm<CityConfig>
          form={form}
          onFinish={handleSave}
          submitter={{
            searchConfig: {
              submitText: '创建城市配置',
              resetText: '重置',
            },
            render: (props, doms) => {
              return <Space>{doms}</Space>;
            },
          }}
          colProps={{ span: 12 }}
          layout="vertical"
          grid={true}
          rowProps={{
            gutter: [16, 16],
          }}
        >
          <ProFormSelect
            name="cityName"
            label="城市名称"
            rules={[{ required: true, message: '请选择城市' }]}
            placeholder="请选择城市"
            options={CITY_OPTIONS}
            fieldProps={{
              showSearch: true,
              filterOption: (input: string, option: any) =>
                (option?.label ?? '')
                  .toLowerCase()
                  .includes(input.toLowerCase()),
              onChange: handleCityChange,
            }}
            colProps={{ span: 12 }}
          />

          <ProFormText
            name="cityCode"
            label="城市区号"
            rules={[{ required: true, message: '城市区号' }]}
            placeholder="选择城市后自动填充"
            fieldProps={{
              readOnly: true,
              style: { backgroundColor: '#f5f5f5' },
            }}
            colProps={{ span: 12 }}
          />

          <ProFormTextArea
            name="cityDescription"
            label="城市介绍"
            rules={[
              { required: true, message: '请输入城市介绍' },
              { max: 200, message: '城市介绍不能超过200个字符' },
            ]}
            placeholder="请输入城市介绍"
            fieldProps={{
              rows: 4,
              showCount: true,
              maxLength: 200,
            }}
            colProps={{ span: 24 }}
          />
        </ProForm>
      </Card>
    </PageContainer>
  );
};

export default CityCreatePage;
