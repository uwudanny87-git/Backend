//importamos la conexion a la base de datos 
import {supabase} from "../db/db.js";
//obtener todos los usuarios
export const UserModel={
    obtenerTodos: async()=>{const {data,error}=await supabase
    .from("usuarios1")
    .select("*");
    return{data,error};

}
};
//crear un nuevo usuario
export const crearUser=async(id,nombre,email,rol)=>{
    const{data,error}=await supabase
    .from("usuarios1")
    .insert({id,nombre,email,rol})
    .select("*")
    .single();
    return {data,error};
};

//actualizar usuarios
export const actualizarUser=async(id,nombre,email,rol)=>{
    const{data,error}=await supabase
    .from("usuarios1")
    .update({id,nombre,email,rol})
    .eq("id",id)
    .select("*")
    .single();
    return{data,error};
};
//eliminar un usuario
export const eliminarUser=async(id)=>{
    const{data,error}=await supabase
    .from("usuarios1")
    .delete()
    .eq("id",id)
    .select("*")
    .single();
    return{data,error};
};
