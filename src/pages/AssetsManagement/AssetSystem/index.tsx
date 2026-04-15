import type { AssetInfo } from '@/types/asset';
import { EditOutlined, PlusOutlined } from '@ant-design/icons';
import type { ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { history } from '@umijs/max';
import { Button, Image, Space, Typography } from 'antd';
import { useCallback } from 'react';

// 资产 mock 数据
const assetMock: AssetInfo[] = [
  {
    productId: 'ASSET001',
    name: 'VIP会员月卡',
    type: '会员服务',
    subType: '月卡',
    price: 99,
    minNum: 1,
    maxNum: 10,
    description: 'VIP会员月卡，享受专属特权和优惠',
    logoUrl: 'https://picsum.photos/80/80?random=20',
    validDays: 30,
  },
  {
    productId: 'ASSET002',
    name: 'VIP会员年卡',
    type: '会员服务',
    subType: '年卡',
    price: 999,
    minNum: 1,
    maxNum: 5,
    description: 'VIP会员年卡，享受专属特权和优惠，购买更划算',
    logoUrl: 'https://picsum.photos/80/80?random=21',
    validDays: 365,
  },
  {
    productId: 'ASSET003',
    name: '钻石会员',
    type: '会员服务',
    subType: '钻石',
    price: 1999,
    minNum: 1,
    maxNum: 3,
    description: '钻石会员，享受最高级别的服务和特权',
    logoUrl: 'https://picsum.photos/80/80?random=22',
    validDays: 365,
  },
];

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
    // 模拟 API 延迟
    await new Promise((resolve) => setTimeout(resolve, 300));
    return {
      success: true,
      data: assetMock as unknown as AssetInfo[],
      total: assetMock.length,
    };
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
