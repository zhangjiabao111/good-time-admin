import {
  getDepartmentById,
  postAdd,
  putUpdate,
} from '@/services/authManage/department';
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
/**
 * 新建资产页面
 * 提供资产创建表单和相关验证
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

  useEffect(() => {
    const fetchInitialData = async () => {
      if (isUpdate) {
        try {
          const res = await getDepartmentById(matchUpdate.params.id as string);
          console.log(res);
          const departmentData = res?.data;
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

  // 处理表单提交
  const handleSubmit = async (params: AddDepartmentParams) => {
    if (isAdd) {
      try {
        const res = await postAdd({
          name: params.name,
          functionDescription: params.functionDescription,
          status: 1, // 1: 启用, 0: 禁用
        });
        if (res.code === 200) {
          message.success('新增成功');
          setTimeout(() => {
            navigate('/authManagement/department');
          }, 2000);
        } else {
          message.error('新增失败');
        }
      } catch (e) {
        message.error('新增失败');
      }
      // 调用新增接口 + message提示 + 跳转回列表页
    } else {
      try {
        const res = await putUpdate({
          id: Number(matchUpdate.params.id),
          name: params.name,
          functionDescription: params.functionDescription,
          status: initialValues.status,
        });
        if (res.code === 200) {
          message.success('更新成功');
        } else {
          message.error('更新失败');
        }
      } catch (e) {
        message.error('更新失败');
      }
    }
  };

  // 处理返回操作
  const handleBack = () => {
    navigate('/authManagement/department');
    // onClick={() => history.push('/AssetsManagement/AssetSystem/NewAsset')}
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
              rules={[{ required: true, message: '请输入职能描述' }]}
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
