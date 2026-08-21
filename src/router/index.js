import Index from "@/pages/frontend/index.vue";
import Login from '@/pages/admin/login.vue'
import { createRouter,createWebHashHistory } from "vue-router";
import AdminIndex from '@/pages/admin/index.vue'
import Admin from "@/layouts/admin/admin.vue";
import AdminArticleList from '@/pages/admin/article-list.vue'
import AdminCategoryList from '@/pages/admin/category-list.vue'
import AdminTagList from '@/pages/admin/tag-list.vue'
import AdminBlogSettings from '@/pages/admin/blog-settings.vue'

//统一在这里说明所有路由
const routes =[
    {
        path:'/',//路由地址
        component:Index,//对应组件
        meta:{//meta信息
            title:'Weblog 首页'//页面标题
        }
    },
    {
        path: '/login', // 登录页
        component: Login,
        meta: {
            title: 'Weblog 登录页'
        }
    },

    {
         path: "/admin", // 后台首页
        component: Admin,
        // 使用到 admin.vue 布局的，都需要放置在其子路由下面
        children: [
    {
        path: "index",  // 等价 /admin/index
        component: AdminIndex,
        meta: { title: '仪表盘' }
    },
    {
        path: "article/list",
        component: AdminArticleList,
        meta: { title: '文章管理' }
    },
    {
        path: "category/list",
        component: AdminCategoryList,
        meta: { title: '分类管理' }
    },
    {
        path: "tag/list",
        component: AdminTagList,
        meta: { title: '标签管理' }
    },
    {
        path: "blog/settings",
        component: AdminBlogSettings,
        meta: { title: '博客设置' }
    },
]
    }
]
const router=createRouter(
    {
        //指定路由的历史管理方式,hash模式指的是URL的路径是通过hash符号(#)进行标识
        history: createWebHashHistory(),
        //routes:routes的缩写
        routes,

    }
)






//ES6模块导出语句，它用于将router对象导出，以便其他文件可以导入和使用这个对象
export default router