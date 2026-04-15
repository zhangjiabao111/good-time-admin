import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { history } from '@umijs/max';
import { Button, message, Popconfirm, Space, Tag } from 'antd';
import React, { useEffect, useState } from 'react';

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

// 城市配置 mock 数据
const cityConfigMock: CityConfig[] = [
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
  {
    id: 4,
    cityName: '广州',
    cityCode: 'GZ',
    cityDescription: '千年商都，美食之都，文化底蕴深厚',
    isEnabled: true,
    createTime: '2024-01-02 11:00:00',
    updateTime: '2024-01-02 11:00:00',
  },
  {
    id: 5,
    cityName: '杭州',
    cityCode: 'HZ',
    cityDescription: '人间天堂，互联网产业发达，创新氛围浓厚',
    isEnabled: true,
    createTime: '2024-01-03 09:30:00',
    updateTime: '2024-01-03 09:30:00',
  },
];

const CityConfigPage: React.FC = () => {
  const [dataSource, setDataSource] = useState<CityConfig[]>([]);
  const [loading, setLoading] = useState(false);

  // 获取城市配置列表（使用 mock 数据）
  const fetchCityConfigs = async () => {
    setLoading(true);
    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      // 使用 mock 数据
      setDataSource([...cityConfigMock]);
    } catch (error: any) {
      console.error('获取城市配置失败:', error);
      message.error(`获取城市配置失败: ${error.message || '未知错误'}`);
    } finally {
      setLoading(false);
    }
  };

  // 删除城市配置（使用 mock 数据）
  const handleDelete = async (id: number) => {
    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      message.success('删除成功');
      fetchCityConfigs();
    } catch (error) {
      message.error('删除失败');
    }
  };

  // 切换城市状态（使用 mock 数据）
  const handleToggleStatus = async (record: CityConfig) => {
    try {
      // 模拟 API 延迟
      await new Promise((resolve) => setTimeout(resolve, 300));
      message.success(record.isEnabled ? '已关闭' : '已开启');
      fetchCityConfigs();
    } catch (error) {
      message.error('状态切换失败');
    }
  };

  useEffect(() => {
    fetchCityConfigs();
  }, []);

  const columns = [
    {
      title: '城市名称',
      dataIndex: 'cityName',
      key: 'cityName',
      width: 120,
    },
    {
      title: '城市区号',
      dataIndex: 'cityCode',
      key: 'cityCode',
      width: 100,
    },
    {
      title: '城市介绍',
      dataIndex: 'cityDescription',
      key: 'cityDescription',
      ellipsis: true,
      width: 200,
    },
    {
      title: '状态',
      dataIndex: 'isEnabled',
      key: 'isEnabled',
      width: 120,
      render: (_: any, record: CityConfig) => (
        <Space>
          <Tag color={record.isEnabled ? 'green' : 'red'}>
            {record.isEnabled ? '已开启' : '已关闭'}
          </Tag>
          <Button
            type="link"
            size="small"
            onClick={() => handleToggleStatus(record)}
          >
            {record.isEnabled ? '关闭' : '开启'}
          </Button>
        </Space>
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
      key: 'createTime',
      width: 150,
      render: (_: any, record: CityConfig) =>
        record.createTime ? new Date(record.createTime).toLocaleString() : '-',
    },
    {
      title: '操作',
      key: 'action',
      width: 150,
      render: (_: any, record: CityConfig) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => {
              // 跳转到编辑页面
              history.push(`/operation/cityCreate/${record.id}`);
            }}
          >
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这个城市配置吗？"
            onConfirm={() => handleDelete(record.id!)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="link" danger icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <PageContainer
      title="开放活动城市"
      subTitle="管理线下活动开放的城市配置"
      extra={[
        <Button
          key="add"
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => history.push('/operation/cityCreate')}
        >
          新增城市配置
        </Button>,
      ]}
    >
      <ProTable<CityConfig>
        columns={columns}
        dataSource={dataSource}
        loading={loading}
        rowKey="id"
        search={false}
        pagination={{
          defaultPageSize: 10,
          showSizeChanger: true,
          showQuickJumper: true,
        }}
        toolBarRender={() => [
          <Button key="refresh" onClick={fetchCityConfigs} loading={loading}>
            刷新
          </Button>,
        ]}
      />
    </PageContainer>
  );
};

export default CityConfigPage;
