import { CityConfig, cityConfigApi } from '@/services/cityConfig';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { history } from '@umijs/max';
import { Button, message, Popconfirm, Space, Tag } from 'antd';
import React, { useEffect, useState } from 'react';

const CityConfigPage: React.FC = () => {
  const [dataSource, setDataSource] = useState<CityConfig[]>([]);
  const [loading, setLoading] = useState(false);

  // 获取城市配置列表
  const fetchCityConfigs = async () => {
    setLoading(true);
    try {
      const response = await cityConfigApi.getCityConfigList();
      console.log('原始响应数据:', response);

      let cityList: CityConfig[] = [];

      // 处理不同的响应格式
      if (response && response.data) {
        if (Array.isArray(response.data)) {
          cityList = response.data;
        } else if ((response.data as any).list) {
          cityList = (response.data as any).list;
        } else if ((response.data as any).data) {
          cityList = (response.data as any).data;
        }
      } else if (Array.isArray(response)) {
        cityList = response;
      }

      console.log('处理后的城市列表:', cityList);
      setDataSource(cityList);

      if (cityList.length === 0) {
        message.info('暂无城市数据');
      }
    } catch (error: any) {
      console.error('获取城市配置失败:', error);
      message.error(`获取城市配置失败: ${error.message || '未知错误'}`);
    } finally {
      setLoading(false);
    }
  };

  // 删除城市配置
  const handleDelete = async (id: number) => {
    try {
      await cityConfigApi.deleteCityConfig(id);
      message.success('删除成功');
      fetchCityConfigs();
    } catch (error) {
      message.error('删除失败');
    }
  };

  // 切换城市状态
  const handleToggleStatus = async (record: CityConfig) => {
    try {
      await cityConfigApi.modifyCityStatus(record.id!, !record.isEnabled);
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
              history.push(`/operation/cityEdit/${record.id}`);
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
