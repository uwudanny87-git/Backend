//importamos la conexion a la base de datos 
import {supabase} from "../db/db.js";
//obtener todos los pedidos
export const facturasModel={
    obtenerTodos: async()=>{const {data,error}=await supabase
    .from("facturas")
    .select("*");
    return{data,error};

}
};
//crear un nuevo pedido
export const crearFactura=async(id_factura, usuarios, detalle_del_pedido, fecha, total, id_del_pedido)=>{
    const{data,error}=await supabase
    .from("facturas")
    .insert({ usuarios, detalle_del_pedido, fecha, total, id_del_pedido})
    .select("*")
    .single();
    return {data,error};
};

//actualizar pedidos
export const actualizarFactura=async(id_factura, usuarios, detalle_del_pedido, fecha, total, id_del_pedido)=>{
    const{data,error}=await supabase
    .from("facturas")
    .update({ usuarios, detalle_del_pedido, fecha, total, id_del_pedido})
    .eq("id_factura",id_factura)
    .select("*")
    .single();
    return{data,error};
};
//eliminar un pedido
export const eliminarFactura=async(id)=>{
    const{data,error}=await supabase
    .from("facturas")
    .delete()
    .eq("id_factura",id)
    .select("*")
    .single();
    return{data,error};
};
