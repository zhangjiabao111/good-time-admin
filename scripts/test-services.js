#!/usr/bin/env node

// 测试多个后端服务的API文档是否可访问
const https = require('https');
const http = require('http');

const services = [
  {
    name: 'Boss服务',
    url: 'http://yuanshix.top:18083/v3/api-docs',
  },
  // 添加更多服务进行测试
  // {
  //   name: '支付服务',
  //   url: 'http://payment.example.com/v3/api-docs',
  // },
];

const testService = (service) => {
  return new Promise((resolve) => {
    const client = service.url.startsWith('https') ? https : http;

    const req = client.get(service.url, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          resolve({
            name: service.name,
            url: service.url,
            status: 'success',
            info: {
              title: json.info?.title || 'Unknown',
              version: json.info?.version || 'Unknown',
              paths: Object.keys(json.paths || {}).length,
            },
          });
        } catch (error) {
          resolve({
            name: service.name,
            url: service.url,
            status: 'error',
            error: 'Invalid JSON response',
          });
        }
      });
    });

    req.on('error', (error) => {
      resolve({
        name: service.name,
        url: service.url,
        status: 'error',
        error: error.message,
      });
    });

    req.setTimeout(5000, () => {
      req.destroy();
      resolve({
        name: service.name,
        url: service.url,
        status: 'error',
        error: 'Request timeout',
      });
    });
  });
};

const testAllServices = async () => {
  console.log('🔍 测试后端服务API文档可访问性...\n');

  const results = await Promise.all(services.map(testService));

  results.forEach((result, index) => {
    console.log(`${index + 1}. ${result.name}`);
    console.log(`   URL: ${result.url}`);

    if (result.status === 'success') {
      console.log(`   ✅ 状态: 可访问`);
      console.log(`   📋 标题: ${result.info.title}`);
      console.log(`   🔢 版本: ${result.info.version}`);
      console.log(`   🛣️  API路径数量: ${result.info.paths}`);
    } else {
      console.log(`   ❌ 状态: 不可访问`);
      console.log(`   🚫 错误: ${result.error}`);
    }
    console.log('');
  });

  const successCount = results.filter((r) => r.status === 'success').length;
  const totalCount = results.length;

  console.log(`📊 测试结果: ${successCount}/${totalCount} 个服务可访问`);

  if (successCount === 0) {
    console.log('\n⚠️  警告: 没有服务可访问，请检查:');
    console.log('   1. 服务是否正在运行');
    console.log('   2. API文档地址是否正确');
    console.log('   3. 网络连接是否正常');
  } else if (successCount < totalCount) {
    console.log('\n⚠️  部分服务不可访问，请检查不可访问的服务配置');
  } else {
    console.log('\n🎉 所有服务都可访问，可以开始生成API代码！');
  }
};

testAllServices().catch(console.error);
