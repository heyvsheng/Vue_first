# first_test_vue

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

明确如何架构
一级路由   victim，登录，然后是头部导航栏
          头部导航栏里有 论坛，匹配，捐赠，ai模型，头像的那个个人中心，这些就是二级路由了
eg：路由怎么配  还有注意就是一级路由要配上routerView，二级路由要配在一级路由的children里
![alt text](@/assets/img/text/image.png)

我们会使用 axios 来请求后端接口, 一般都会对 axios 进行一些配置 (比如: 配置基础地址等)
一般项目开发中, 都会对 axios 进行基本的二次封装, 单独封装到一个模块中, 便于使用

'import axios from 'axios';

// 设置 baseURL
axios.defaults.baseURL = 'https://api.example.com';

// 后续的请求会自动拼接 baseURL
axios.get('/users');        // 实际请求: https://api.example.com/users
axios.post('/posts');       // 实际请求: https://api.example.com/posts'
