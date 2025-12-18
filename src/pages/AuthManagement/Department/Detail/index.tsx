import type { CreateAssetParams } from '@/types/asset';
import {
  PageContainer,
  ProForm,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { useNavigate } from '@umijs/max';
import { Card, Space } from 'antd';
import { useCallback } from 'react';
/**
 * 新建资产页面
 * 提供资产创建表单和相关验证
 */
const NewAsset: React.FC = () => {
  const navigate = useNavigate();

  // 处理表单提交
  const handleSubmit = () => {};

  // 处理返回操作
  const handleBack = useCallback(() => {
    navigate('/AssetsManagement/AssetSystem');
  }, [navigate]);

  return (
    <PageContainer title="部门管理" onBack={handleBack}>
      <Card>
        <ProForm<CreateAssetParams>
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
        >
          <ProFormText
            name="name"
            label="部门名称"
            rules={[{ required: true, message: '请输入部门名称' }]}
            placeholder="请输入部门名称"
          />

          <ProFormTextArea
            name="description"
            label="职能描述"
            rules={[{ required: true, message: '请输入职能描述' }]}
            placeholder="请输入职能描述"
            fieldProps={{
              rows: 4,
            }}
          />
        </ProForm>
      </Card>
    </PageContainer>
  );
};

export default NewAsset;
