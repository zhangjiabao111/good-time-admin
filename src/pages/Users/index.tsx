// src/pages/UserDataPage/index.jsx
import UserDataModal from '@/components/Users/CreateUser';
import { PlusOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-layout';
import { Button, Card } from 'antd';
import { useState } from 'react';

const UserDataPage = () => {
  const [modalVisible, setModalVisible] = useState(false);

  // 打开模态框
  const showModal = () => {
    setModalVisible(true);
  };

  // 关闭模态框
  const hideModal = () => {
    setModalVisible(false);
  };

  return (
    <PageContainer>
      <Card
        title="用户数据生成器"
        extra={
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={showModal}
            size="large"
          >
            生成用户数据
          </Button>
        }
      >
        {/* 使用说明 */}
        <div
          style={{
            marginBottom: 16,
            padding: 16,
            background: '#f5f5f5',
            borderRadius: 6,
          }}
        >
          <p style={{ marginBottom: 8 }}>
            <strong>使用说明：</strong>
          </p>
          <p>1. 点击&quot;生成用户数据&ldquo;按钮打开配置面板</p>
          <p>2. 在模态框中设置生成参数（性别、地区、年龄范围和数量）</p>
          <p>3. 点击&quot;生成&ldquo;按钮创建模拟用户数据</p>
          <p>4. 生成的数据将显示在下方的表格中</p>
        </div>

        {/* 用户数据生成模态框 */}
        <UserDataModal visible={modalVisible} onClose={hideModal} />
      </Card>
    </PageContainer>
  );
};

export default UserDataPage;
