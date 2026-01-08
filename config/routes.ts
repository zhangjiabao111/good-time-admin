const routes = [
  {
    path: '/login',
    component: './Login',
    layout: false,
    hideInMenu: true,
  },
  {
    path: '/',
    redirect: '/login',
  },
  {
    name: '资产管理',
    path: '/assetsManagement',
    icon: 'ApartmentOutlined',
    routes: [
      {
        name: '资产系统',
        path: '/assetsManagement/assetSystem',
        component: './AssetsManagement/AssetSystem',
        hideInBreadcrumb: true,
      },
      {
        name: '新建资产',
        path: '/assetsManagement/assetSystem/newAsset',
        component: './AssetsManagement/AssetSystem/NewAsset',
        hideInBreadcrumb: true,
        hideInMenu: true,
      },
    ],
  },
  {
    name: '线下活动',
    path: '/operation',
    icon: 'SettingOutlined',
    routes: [
      {
        name: '活动列表',
        path: '/operation/activityList',
        component: './ActivityList',
        hideInBreadcrumb: true,
      },
      {
        name: '发布新活动',
        path: '/operation/activityCreate',
        component: './ActivityCreate',
        hideInBreadcrumb: true,
        hideInMenu: true,
      },
      {
        name: '开放活动城市',
        path: '/operation/cityConfig',
        component: './CityConfig',
        hideInBreadcrumb: true,
      },
      {
        name: '新增城市配置',
        path: '/operation/cityCreate',
        component: './CityCreate',
        hideInBreadcrumb: true,
        hideInMenu: true,
      },
      {
        name: '活动详情',
        path: '/operation/activityDetail/:id',
        component: './ActivityDetail',
        hideInBreadcrumb: true,
        hideInMenu: true,
      },
    ],
  },
  {
    name: '消息管理',
    path: '/messageManagement',
    icon: 'MessageOutlined',
    routes: [
      {
        name: '消息列表',
        path: '/messageManagement',
        component: './MessageManagement',
        hideInBreadcrumb: true,
      },
      {
        name: '新建消息',
        path: '/messageManagement/messageCreate',
        component: './MessageManagement/MessageCreate',
        hideInBreadcrumb: true,
        hideInMenu: true,
      },
      {
        name: '编辑消息',
        path: '/messageManagement/messageEdit/:id',
        component: './MessageManagement/MessageEdit',
        hideInBreadcrumb: true,
        hideInMenu: true,
      },
    ],
  },
  {
    name: '举报管理',
    path: '/report',
    icon: 'WarningOutlined',
    routes: [
      {
        name: '举报列表',
        path: '/report/reportList',
        component: './Report',
        hideInBreadcrumb: true,
      },
      // {
      //   name: '举报详情',
      //   path: '/report/reportDetail/:id',
      //   component: './ReportDetail',
      //   hideInBreadcrumb: true,
      //    hideInMenu: true,
      // },
    ],
  },
  {
    name: '用户管理',
    path: '/users',
    icon: 'UserOutlined',
    routes: [
      {
        path: '/users/createData',
        name: '用户数据生成',
        component: './Users',
        icon: 'userAdd',
        hideInBreadcrumb: true,
      },
      {
        path: '/users/fundManagement',
        name: '资金管理',
        component: './FundManagement',
        icon: 'AccountBookOutlined',
        hideInBreadcrumb: true,
      },
    ],
  },
  {
    name: '权限管理',
    path: '/authManagement',
    icon: 'TeamOutlined',
    routes: [
      {
        name: '部门管理',
        path: '/authManagement/department',
        component: './AuthManagement/Department',
        hideInBreadcrumb: true,
      },
      {
        name: '新建部门管理',
        path: '/authManagement/department/add',
        component: './AuthManagement/Department/Add',
        hideInBreadcrumb: true,
        hideInMenu: true,
      },
      {
        name: '编辑部门管理',
        path: '/authManagement/department/update/:id',
        component: './AuthManagement/Department/Add',
        hideInBreadcrumb: true,
        hideInMenu: true,
      },
      {
        name: '部门权限设置',
        path: '/authManagement/department/authSetting/:id',
        component: './AuthManagement/common/AuthSetting',
        hideInBreadcrumb: true,
        hideInMenu: true,
      },
      {
        name: '成员权限设置',
        path: '/authManagement/member/authSetting/:id',
        component: './AuthManagement/common/AuthSetting',
        hideInBreadcrumb: true,
        hideInMenu: true,
      },
      {
        name: '成员管理',
        path: '/authManagement/member',
        component: './AuthManagement/Member',
        hideInBreadcrumb: true,
      },
      {
        name: '新增成员',
        path: '/authManagement/member/add',
        component: './AuthManagement/Member/Add',
        hideInBreadcrumb: true,
        hideInMenu: true,
      },
      {
        name: '编辑成员',
        path: '/authManagement/member/update/:id',
        component: './AuthManagement/Member/Add',
        hideInBreadcrumb: true,
        hideInMenu: true,
      },
    ],
  },
];

export default routes;
