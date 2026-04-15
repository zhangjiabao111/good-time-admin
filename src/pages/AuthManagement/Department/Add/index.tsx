import type { AddDepartmentParams } from '@/types/asset';
import {
  PageContainer,
  ProForm,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { useMatch, useNavigate } from '@umijs/max';
import { Card, message, Space, Spin } from 'antd';
import { useEffect, useState } from 'react';

// 部门详细 mock 数据
const departmentDetailMock = [
  {
    id: 1,
    name: '管理员',
    functionDescription: '系统管理员，拥有所有权限',
    status: 1,
    createTime: '2024-01-01 10:00:00',
  },
  {
    id: 2,
    name: '运营部',
    functionDescription: '负责活动管理和用户运营',
    status: 1,
    createTime: '2024-01-02 14:30:00',
  },
  {
    id: 3,
    name: '市场部',
    functionDescription: '负责市场推广和营销活动',
    status: 1,
    createTime: '2024-01-03 09:15:00',
  },
  {
    id: 4,
    name: '客服部',
    functionDescription: '处理用户咨询和投诉',
    status: 0,
    createTime: '2024-01-04 11:20:00',
  },
];

/**
 * 新增&&编辑部门
 */
const AddDepartment: React.FC = () => {
  const matchUpdate = useMatch('/authManagement/department/update/:id');
  const isUpdate = !!matchUpdate;
  const isAdd = !matchUpdate;
  const [isLoadingUpdateData, setIsLoadingUpdateData] = useState(isUpdate);

  const [initialValues, setInitialValues] = useState<AddDepartmentParams>({
    name: '',
    functionDescription: '',
    status: 1,
  });

  // 获取部门详情（使用 mock 数据）
  const getDepartmentByIdMock = (id: string) => {
    return departmentDetailMock.find((item) => item.id === Number(id)) || {
      id: Number(id),
      name: '未知部门',
      functionDescription: '',
      status: 1,
      createTime: '',
    };
  };

  useEffect(() => {
    const fetchInitialData = async () => {
      if (isUpdate) {
        try {
          // 模拟 API 延迟
          await new Promise((resolve) => setTimeout(resolve, 300));
          // 使用 mock 数据
          const departmentData = getDepartmentByIdMock(
            matchUpdate.params.id as string,
          );
          if (departmentData) {
            setInitialValues({
              name: departmentData.name || '',
              functionDescription: departmentData.functionDescription || '',
              status: departmentData.status || 1,
            });
            setIsLoadingUpdateData(false);
          }
        } catch (e) {
          message.error('获取部门信息失败');
        }
      }
    };
    fetchInitialData();
  }, []);

  const navigate = useNavigate();

  // 提交表单（使用 mock 数据）
  const handleSubmit = async (params: AddDepartmentParams) => {
    if (isAdd) {
      try {
        // 模拟 API 延迟
        await new Promise((resolve) => setTimeout(resolve, 300));
        message.success('新增成功');
        setTimeout(() => {
          navigate('/authManagement/department');
        }, 2000);
      } catch (e) {
        message.error('新增失败');
      }
    } else {
      try {
        // 模拟 API 延迟
        await new Promise((resolve) => setTimeout(resolve, 300));
        message.success('更新成功');
        setTimeout(() => {
          navigate('/authManagement/department');
        }, 2000);
      } catch (e) {
        message.error('更新失败');
      }
    }
  };

  const handleBack = () => {
    navigate('/authManagement/department');
  };

  return (
    <PageContainer title="部门管理" onBack={handleBack}>
      <Card>
        {isLoadingUpdateData ? (
          <Spin />
        ) : (
          <ProForm
            onFinish={handleSubmit}
            submitter={{
              searchConfig: {
                submitText: '提交',
              },
              resetButtonProps: { style: { display: 'none' } },
              render: (props, doms) => {
                return <Space>{doms}</Space>;
              },
            }}
            colProps={{ span: 24 }}
            // layout="vertical"
            grid={true}
            rowProps={{
              gutter: [16, 16],
            }}
            initialValues={initialValues}
          >
            <ProFormText
              name="name"
              label="部门名称"
              rules={[{ required: true, message: '请输入部门名称' }]}
              placeholder="请输入部门名称"
            />

            <ProFormTextArea
              name="functionDescription"
              label="职能描述"
              rules={[{ message: '请输入职能描述' }]}
              placeholder="请输入职能描述"
              fieldProps={{
                rows: 4,
              }}
            />
          </ProForm>
        )}
      </Card>
    </PageContainer>
  );
};

export default AddDepartment;
