//importamos la conexion a la base de datos 
import {supabase} from "../db/db.js";
//obtener todos los pedidos
export const PedidosModel={
    obtenerTodos: async()=>{const {data,error}=await supabase
    .from("pedidos")
    .select("*");
    return{data,error};

}
};
//crear un nuevo pedido
export const crearPedido=async(id,nombre_producto,detalle_producto,precio_producto, fecha_producto,usuario_id)=>{
    const{data,error}=await supabase
    .from("pedidos")
    .insert({nombre_producto, detalle_producto, precio_producto, fecha_producto, usuario_id})
    .select("*")
    .single();
    return {data,error};
};

//actualizar pedidos
export const actualizarPedido=async(id,nombre_producto,detalle_producto,precio_producto, fecha_producto,usuario_id)=>{
    const{data,error}=await supabase
    .from("pedidos")
    .update({nombre_producto, detalle_producto, precio_producto, fecha_producto, usuario_id})
    .eq("id",id)
    .select("*")
    .single();
    return{data,error};
};
//eliminar un pedido
export const eliminarPedido=async(id)=>{
    const{data,error}=await supabase
    .from("pedidos")
    .delete()
    .eq("id",id)
    .select("*")
    .single();
    return{data,error};
};
