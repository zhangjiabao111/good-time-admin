const routes = [
  {
    path: '/',
    redirect: '/assetsManagement',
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
];

export default routes;
