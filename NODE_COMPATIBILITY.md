# Node.js 兼容性说明

## 概述

本项目已配置为支持旧版本Node.js（>=12.0.0），通过使用polyfills来提供现代Web API的兼容性。

## 支持的Node.js版本

- **最低版本**: Node.js 12.0.0
- **推荐版本**: Node.js 16.x 或更高
- **最佳版本**: Node.js 18.x 或更高（原生支持Fetch API）

## 已配置的Polyfills

### 1. Headers API

- **问题**: 旧版本Node.js不支持 `new Headers()`
- **解决方案**: 使用 `node-fetch` 提供的 Headers 实现
- **使用方式**:
  ```javascript
  const { Headers } = require('./utils/polyfills');
  // 或者直接使用（已全局注册）
  const headers = new Headers();
  ```

### 2. Fetch API

- **问题**: Node.js 18以下版本不支持原生fetch
- **解决方案**: 使用 `node-fetch` 作为polyfill
- **使用方式**:
  ```javascript
  const { fetch } = require('./utils/polyfills');
  // 或者直接使用（已全局注册）
  fetch('https://api.example.com/data')
    .then((response) => response.json())
    .then((data) => console.log(data));
  ```

### 3. Request/Response API

- **问题**: 旧版本Node.js不支持Request和Response构造函数
- **解决方案**: 使用 `node-fetch` 提供的实现
- **使用方式**:
  ```javascript
  const { Request, Response } = require('./utils/polyfills');
  ```

## 自动加载

polyfills会在应用启动时自动加载，无需手动引入。在 `app.js` 中已经配置：

```javascript
// 引入polyfills以支持旧版本Node.js
require('./utils/polyfills');
```

## 依赖说明

- `node-fetch`: ^2.7.0 - 提供Fetch API的polyfill实现
- 支持CommonJS模块系统
- 兼容Node.js 12+版本

## 注意事项

1. 如果升级到Node.js 18+，可以考虑移除polyfills
2. `node-fetch` v3+ 只支持ES模块，当前使用v2版本以保持兼容性
3. 在生产环境中，建议使用Node.js 16+以获得更好的性能

## 升级建议

当您的环境支持Node.js 18+时，可以：

1. 移除 `utils/polyfills.js` 文件
2. 从 `app.js` 中移除polyfills引入
3. 升级到 `node-fetch` v3+（如果项目支持ES模块）
4. 在 `package.json` 中更新engines字段
