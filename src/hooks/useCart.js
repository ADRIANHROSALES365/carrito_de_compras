/*Un custom hook debe de ser solo logica por eso es un JS */
import { useState,useEffect } from "react"
import { db } from "../data/db"
import { useMemo } from "react";

export const useCart=()=>{
    /*Vemos si el local sotrage esta vacio o no  */
   var initialCart=()=>{
      const localStorageCart=localStorage.getItem('cart');
      return localStorageCart ? JSON.parse(localStorageCart) : []
   }

    /*Agregamos un State para la base de datos */
       var[data]=useState(db);
    /*Agregamos un state para el carrito */
       var[cart,setCart]=useState(initialCart);
    useEffect(()=>{
      localStorage.setItem('cart',JSON.stringify(cart));
    },[cart])

    var addToCart=(item)=>{
      /*Aqui estamos checando si el elemento que estamos presionando existe en nustro carrito */
      const itemExist=cart.findIndex(guitar => guitar.id===item.id);
      /*Si no existe en el arreglo del carrito ese id va a tirar -1 , pero si existe va a tirar 1 */
      console.log(itemExist);
      if (itemExist>=0)//Existe en el carrito
      { 
         if(cart[itemExist].quantity>=5) return
          /*Nunca se debe de modificar directamente la variable del state siempre debe de ser atravez del setState o indirectamente */
          //PEJEMPLO
          const updatedCart=[...cart];//Tomamos una copia del carrito para modificarlo indirectamente
          updatedCart[itemExist/*Aqui estamos poniendo el index del elemento que ya esta en el carrito*/].quantity/*Aqui accedemos a la propiedad del objeto que ya esta en el carrito */++/*le sumamos 1*/ ;
          //Modificamos la variable del state con la funcion set pasandole el carrito ya updateado con la cantidad nueva.
          setCart(updatedCart);
      }
      else{
        item.quantity=1;//Agregamos una propiedad quantity al objeto que vamos agregar al estado
        setCart(prevCart=>[...prevCart,item]);
      }
      /*Pero aqui sigue agregando elementos al carrito todavia no lo paramos */
     
    }

    function removeFromCart(id){
      setCart(prevCart=>prevCart.filter(item=>item.id!==id));
    }

    function increaseQuantity(id){
      let updatedCart= cart.map(item=>{
        if(item.id===id && item.quantity<5)
        {
          return {...item,quantity : item.quantity+1}
        }
        return item
      })
      setCart(updatedCart);
    }

    function decreaseQuantity(id){
      let updatedCart2=cart.map(item=>{
        if(item.id===id&& item.quantity>1)
        {
          return {...item,quantity: item.quantity-1}
        }
        else
        return item
      })
      setCart(updatedCart2);
    }

    function delete_cart(){
      setCart([]);
    }

    var isEmpty=useMemo(()=>cart.length===0,[cart]);

    var total_apagar=useMemo(()=>cart.reduce((prev,current)=>prev + (current.quantity*current.price),0),[cart]);

    return{
        /*Hay que retornar las variables en el custom hook para podermas importar en otro lado */
        data,
        cart,
        addToCart,
        removeFromCart,
        decreaseQuantity,
        increaseQuantity,
        delete_cart,
        isEmpty,
        total_apagar
    }

}