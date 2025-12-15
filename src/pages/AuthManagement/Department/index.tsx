import { postList } from '@/services/authManage/department';
import type { departmentInfo } from '@/types/asset';
import { EditOutlined, PlusOutlined } from '@ant-design/icons';
import type { ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { history } from '@umijs/max';
import { Button } from 'antd';
import { useCallback } from 'react';

const columns: ProColumns<departmentInfo>[] = [
  {
    title: '角色',
    dataIndex: 'roleName',
    ellipsis: true,
  },
  {
    title: '职能描述',
    dataIndex: 'perms',
  },
  {
    title: '添加时间',
    dataIndex: 'subType',
  },
  {
    title: '操作',
    fixed: 'right',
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
      onClick={() => history.push('/authManagement/department/detail')}
    >
      新增
    </Button>
  );
};

const Department: React.FC = () => {
  const handleRequest = useCallback(async (params: any) => {
    const res = await postList({
      pageNo: params.current,
      pageSize: params.pageSize,
    });
    return {
      success: true,
      data: (res?.data?.records || []) as unknown as departmentInfo[],
      total: res?.data?.total || 0,
    };
  }, []);

  return (
    <PageContainer
      header={{
        title: false,
        breadcrumb: {},
      }}
    >
      <ProTable
        columns={columns}
        headerTitle="部门管理列表"
        request={handleRequest}
        options={false}
        search={false}
        scroll={{ x: 'max-content' }}
        toolBarRender={() => [<AddAsset key="add" />]}
      />
    </PageContainer>
  );
};

export default Department;
