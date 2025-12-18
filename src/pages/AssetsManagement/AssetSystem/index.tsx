import { authLogin } from '@/services/admin/auth';
import { postList } from '@/services/admin/bosszichanzhifumokuai';
import type { AssetInfo } from '@/types/asset';
import { EditOutlined, PlusOutlined } from '@ant-design/icons';
import type { ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { history } from '@umijs/max';
import { Button, Image, Space, Typography } from 'antd';
import { useCallback, useEffect } from 'react';

const columns: ProColumns<AssetInfo>[] = [
  {
    title: '资产ID',
    dataIndex: 'productId',
    copyable: true,
  },
  {
    title: '资产名称',
    dataIndex: 'name',
    ellipsis: true,
  },
  {
    title: '资产主类型',
    dataIndex: 'type',
  },
  {
    title: '资产子类型',
    dataIndex: 'subType',
  },
  {
    title: '价格',
    dataIndex: 'price',
    valueType: 'money',
    hideInSearch: true,
  },
  {
    title: '购买数量限制',
    hideInSearch: true,
    render: (_, record) => (
      <Space>
        <div>最少: {record.minNum}</div>
        <div>最多: {record.maxNum}</div>
      </Space>
    ),
  },
  {
    title: '资产描述',
    dataIndex: 'description',
    hideInSearch: true,
    render: (_, record) => (
      <Typography.Text style={{ width: 200 }} ellipsis={{ tooltip: true }}>
        {record.description}
      </Typography.Text>
    ),
  },
  {
    title: '资产Logo',
    dataIndex: 'logoUrl',
    hideInSearch: true,
    render: (_, record) => (
      <Image style={{ borderRadius: 8 }} src={record.logoUrl} height={50} />
    ),
  },
  {
    title: '有效时长',
    dataIndex: 'validDays',
    hideInSearch: true,
  },
  {
    title: '操作',
    fixed: 'right',
    hideInSearch: true,
    width: 100,
    render: () => (
      <Button
        type="link"
        icon={<EditOutlined />}
        onClick={() => history.push('/AssetsManagement/AssetSystem/NewAsset')}
      >
        编辑
      </Button>
    ),
  },
];

const AddAsset = () => {
  return (
    <Button
      key="add"
      type="primary"
      icon={<PlusOutlined />}
      onClick={() => history.push('/AssetsManagement/AssetSystem/NewAsset')}
    >
      新增资产
    </Button>
  );
};

const AssetSystem: React.FC = () => {
  const handleRequest = useCallback(async (params: any) => {
    const res = await postList({
      pageNo: params.current,
      pageSize: params.pageSize,
    });
    return {
      success: true,
      data: (res?.data?.records || []) as unknown as AssetInfo[],
      total: res?.data?.total || 0,
    };
  }, []);

  const getAuthLogin = async (params) => {
    const res = await authLogin(params);
    localStorage.setItem('token', res.data.token);
  };

  useEffect(() => {
    getAuthLogin({
      username: 'admin',
      password: '123456',
    });
  }, []);

  return (
    <PageContainer>
      <ProTable
        columns={columns}
        headerTitle="资产管理系统"
        request={handleRequest}
        rowKey="productId"
        options={false}
        search={{ collapsed: false, collapseRender: false }}
        scroll={{ x: 'max-content' }}
        toolBarRender={() => [<AddAsset key="add" />]}
      />
    </PageContainer>
  );
};

export default AssetSystem;
