export interface ShippingPayload {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  shippingMethod: "standard" | "express";
  cartItems: any[]; // Consider making a specific interface for Cart Items
  total: number;
}

export const shippingdata = async (payload: ShippingPayload)=>{
    const res = await fetch("http://localhost:3001/shipping" ,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(payload)
    });

    const contentType = res.headers.get("content-type");
    if(!contentType || !contentType.includes('application/json')){
        throw new Error("Invalid server error")
    }

    const data = await res.json();
    
    if(!res.ok){
        const msg = Array.isArray(data.message) ? data.message.join(", "):data.message;
        throw new Error(msg);
    }

    return data;
};