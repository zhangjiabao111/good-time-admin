import {
  deleteDepartment,
  postList,
  putUpdate,
} from '@/services/authManage/department';
import type { DepartmentInfo } from '@/types/asset';
import {
  DeleteOutlined,
  EditOutlined,
  PlusOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import type { ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { history } from '@umijs/max';
import { Button, message, Popconfirm, Space, Switch } from 'antd';
import dayjs from 'dayjs';
import { useCallback, useRef, useState } from 'react';

const AddAsset = () => {
  return (
    <Button
      key="add"
      type="primary"
      icon={<PlusOutlined />}
      onClick={() => history.push('/authManagement/department/add')}
    >
      新增
    </Button>
  );
};

interface ActionType {
  reload: (resetPageIndex?: boolean) => void;
}

const Department: React.FC = () => {
  const actionRef = useRef<ActionType>();

  // 记录每个部门的启用状态是否正在切换
  const [loadingSwichers, setLoadingSwichers] = useState<
    Record<number, boolean>
  >({});

  const handleRequest = useCallback(async (params: any) => {
    const res = await postList({
      pageNo: params.current,
      pageSize: params.pageSize,
    });
    return {
      success: true,
      data: (res?.data?.records || []) as unknown as DepartmentInfo[],
      total: res?.data?.total || 0,
    };
  }, []);

  const handleToggleStatus = async (record: DepartmentInfo) => {
    try {
      setLoadingSwichers({ ...loadingSwichers, [record.id]: true });
      const res = await putUpdate({
        id: record.id,
        status: record.status === 1 ? 0 : 1,
        name: record.name,
        functionDescription: record.functionDescription,
      });
      if (res.code === 200) {
        message.success(record.status === 0 ? '启用成功' : '禁用成功');
        actionRef.current?.reload();
        setLoadingSwichers({ ...loadingSwichers, [record.id]: false });
      } else {
        message.error(record.status === 0 ? '启用失败' : '禁用失败');
        setLoadingSwichers({ ...loadingSwichers, [record.id]: false });
      }
    } catch (error) {
      message.error(record.status === 0 ? '启用失败' : '禁用失败');
      setLoadingSwichers({ ...loadingSwichers, [record.id]: false });
    }
  };

  // 处理删除
  const handleDelete = async (id?: number) => {
    if (!id) {
      return;
    }
    try {
      const res = await deleteDepartment(id);
      if (res.code === 200) {
        message.success('删除成功');
        actionRef.current?.reload();
      } else {
        message.error('删除失败');
      }
      // TODO: 调用删除API
      // await deleteDepartment(id);
      // 刷新列表
      // window.location.reload();
    } catch (error) {
      message.error('删除失败');
    }
  };

  const columns: ProColumns<DepartmentInfo>[] = [
    {
      title: '角色',
      dataIndex: 'name',
      ellipsis: true,
    },
    {
      title: '职能描述',
      dataIndex: 'functionDescription',
      render: (functionDescription) => functionDescription || '暂无描述',
    },
    {
      title: '添加时间',
      dataIndex: 'createTime',
      render: (_, record) =>
        record.createTime
          ? dayjs(record.createTime).format('YYYY-MM-DD hh:mm:ss')
          : '-',
    },
    {
      title: '是否启用',
      dataIndex: 'status',
      render: (_, record) => (
        <Switch
          checked={record.status === 1}
          loading={loadingSwichers[record.id]}
          onChange={() => handleToggleStatus(record)}
        />
      ),
    },
    {
      title: '操作',
      fixed: 'right',
      width: 200,
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            icon={<SettingOutlined />}
            onClick={() => {
              history.push(
                `/authManagement/department/authSetting/${record.id}`,
              );
            }}
          >
            权限设置
          </Button>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() =>
              history.push(`/authManagement/department/update/${record.id}`)
            }
          >
            编辑
          </Button>
          <Popconfirm
            title="确定要删除这个部门吗？"
            onConfirm={() => handleDelete(record.id)}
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

  const filterData = (dataSource: DepartmentInfo[]) =>
    dataSource.filter((item: DepartmentInfo) => item.status !== 2);

  return (
    <PageContainer
      header={{
        title: false,
        breadcrumb: {},
      }}
    >
      <ProTable
        actionRef={actionRef as any}
        columns={columns}
        headerTitle="部门管理列表"
        request={handleRequest}
        postData={filterData}
        options={false}
        search={false}
        scroll={{ x: 'max-content' }}
        toolBarRender={() => [<AddAsset key="add" />]}
        pagination={{ pageSize: 10 }}
      />
    </PageContainer>
  );
};

export default Department;
