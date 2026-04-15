// import './styles/button-theme.css';
// 运行时配置
// 全局初始化数据配置，用于 Layout 用户信息和权限初始化

import { history, RequestConfig } from '@umijs/max';
import { Avatar, Dropdown, Space, Typography } from 'antd';
import React from 'react';

// 更多信息见文档：https://umijs.org/docs/api/runtime-config#getinitialstate
export async function getInitialState(): Promise<{
  name: string;
  logo: string;
}> {
  return {
    name: '管理员',
    logo: 'https://img.alicdn.com/tfs/TB1YHEpwUT1gK0jSZFhXXaAtVXa-28-27.svg',
  };
}

export const layout = ({ initialState }: { initialState: any }) => {
  // 退出登录处理
  const handleLogout = () => {
    localStorage.removeItem('token');
    history.push('/login');
  };

  // 下拉菜单的选项
  const menuItems = [
    {
      key: 'logout',
      label: '退出登录',
      onClick: handleLogout,
    },
  ];

  return {
    logo: 'https://img.alicdn.com/tfs/TB1YHEpwUT1gK0jSZFhXXaAtVXa-28-27.svg',
    menu: { locale: false },
    fixedHeader: true,
    layout: 'mix',
    headerTitleRender: () => {
      return (
        <div
          style={{
            fontSize: '18px',
            fontWeight: 'bold',
            color: '#8B5CF6',
            textShadow: '0 1px 2px rgba(0,0,0,0.1)',
          }}
        >
          缘拾管理系统
        </div>
      );
    },
    // 自定义右侧内容，显示用户头像和下拉菜单
    rightContentRender: () => {
      return (
        <Dropdown menu={{ items: menuItems }} placement="bottomRight">
          <Space style={{ cursor: 'pointer' }}>
            <Avatar
              src="https://img.alicdn.com/tfs/TB1YHEpwUT1gK0jSZFhXXaAtVXa-28-27.svg"
              size="small"
            />
            <Typography.Text>管理员</Typography.Text>
          </Space>
        </Dropdown>
      );
    },
  };
};

if (typeof window !== 'undefined') {
  const originalError = console.error;
  console.error = (...args) => {
    if (
      args[0] &&
      typeof args[0] === 'string' &&
      args[0].includes('findDOMNode')
    ) {
      return;
    }
    originalError.apply(console, args);
  };
}
// 在 app.ts 或全局配置中添加
export const request: RequestConfig = {
  baseURL: '/api',
  timeout: 30000,
  errorConfig: {
    errorHandler: (error: any) => {
      console.error('请求错误:', error);
    },
  },
  requestInterceptors: [
    (url: string, options: any) => {
      // 注入 token
      const token =
        typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      const headers = {
        ...(options?.headers || {}),
      };
      if (token) {
        headers['Authorization'] = `${token}`;
      }

      // 统一打印请求日志（method, url, headers, body/params）
      try {
        console.log('[API Request]', {
          method: options?.method || 'GET',
          url,
          headers,
          params: options?.params,
          data: options?.data,
        });
      } catch (e) {}

      return {
        url,
        options: {
          ...options,
          headers,
        },
      };
    },
  ],
  responseInterceptors: [
    (response: any) => {
      console.log('[API Response]:', response);
      return response;
    },
  ],
};

// 路由守卫已移除，现在可以直接访问所有页面
export const onRouteChange = ({ location }) => {
  // 路由守卫已禁用，所有页面都可以直接访问
};
