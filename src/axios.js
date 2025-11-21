import axios from "axios";

//创建Axios实例
const instance = axios.create({
    baseURL:"/api",//你的 api 基础url
    timeout:7000,//请求超时时间
})
//暴露出去
export default instance;