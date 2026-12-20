'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Product } from '@/data/products';
import { products } from '@/data/products';
type Line={product:Product; quantity:number};
type Store={cart:Line[]; ready:boolean; add:(p:Product,quantity?:number)=>void; setQty:(slug:string,n:number)=>void; remove:(slug:string)=>void};
const Context=createContext<Store|null>(null);
export function StoreProvider({children}:{children:React.ReactNode}) { const [cart,setCart]=useState<Line[]>([]); const [ready,setReady]=useState(false);
 useEffect(()=>{try{const raw=localStorage.getItem('dk-cart');const parsed:unknown=raw?JSON.parse(raw):[];if(Array.isArray(parsed)){const restored=parsed.flatMap((item):Line[]=>{if(!item||typeof item!=='object')return[];const row=item as {product?:{slug?:unknown};slug?:unknown;quantity?:unknown;qty?:unknown};const slug=typeof row.product?.slug==='string'?row.product.slug:typeof row.slug==='string'?row.slug:'';const product=products.find(p=>p.slug===slug);const amount=Number(row.quantity??row.qty);return product&&Number.isSafeInteger(amount)&&amount>0&&amount<=99?[{product,quantity:amount}]:[]});setCart(restored)}}catch{try{localStorage.removeItem('dk-cart')}catch{}}setReady(true)},[]);
 useEffect(()=>{if(ready)try{localStorage.setItem('dk-cart',JSON.stringify(cart))}catch{}},[cart,ready]);
 const add=useCallback((p:Product,quantity=1)=>{const amount=Math.floor(quantity);if(!products.some(item=>item.slug===p.slug)||!Number.isSafeInteger(amount)||amount<1)return;setCart(c=>{const found=c.find(x=>x.product.slug===p.slug);return found?c.map(x=>x.product.slug===p.slug?{...x,quantity:x.quantity+amount}:x):[...c,{product:products.find(item=>item.slug===p.slug)!,quantity:amount}]})},[]);
 const setQty=useCallback((slug:string,n:number)=>{const amount=Math.floor(n);if(!Number.isSafeInteger(amount)||amount<1){setCart(c=>c.filter(x=>x.product.slug!==slug));return}setCart(c=>c.map(x=>x.product.slug===slug?{...x,quantity:amount}:x))},[]);
 const remove=useCallback((slug:string)=>setCart(c=>c.filter(x=>x.product.slug!==slug)),[]);
 const value=useMemo(()=>({cart,ready,add,setQty,remove}),[cart,ready,add,setQty,remove]);
 return <Context.Provider value={value}>{children}</Context.Provider> }
export function useStore(){const s=useContext(Context);if(!s)throw new Error('StoreProvider missing');return s}
