// import './styles/button-theme.css';
// 运行时配置
// 全局初始化数据配置，用于 Layout 用户信息和权限初始化
// 更多信息见文档：https://umijs.org/docs/api/runtime-config#getinitialstate
export async function getInitialState(): Promise<{
  name: string;
  logo: string;
}> {
  return {
    name: '@umijs/max',
    logo: 'https://img.alicdn.com/tfs/TB1YHEpwUT1gK0jSZFhXXaAtVXa-28-27.svg',
  };
}

export const layout = ({ initialState }: { initialState: any }) => {
  return {
    logo: 'https://img.alicdn.com/tfs/TB1YHEpwUT1gK0jSZFhXXaAtVXa-28-27.svg',
    menu: { locale: false },
    fixedHeader: true,
    layout: 'mix',
    avatarProps: {
      src: initialState.logo,
      size: 'small',
      title: initialState.name,
    },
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
