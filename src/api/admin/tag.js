import axios from "@/axios";
import { data } from "autoprefixer";

//获取标签分页数据
export function getTagPageList (data) {
    return axios.post("/admin/tag/list", data)
}

// 添加分类
export function addTag(data) {
     return axios.post("/admin/tag/add", data)
 }
//删除分类  
 export function deleteTag(id){
     return axios.post("/admin/tag/delete",{id})
 }