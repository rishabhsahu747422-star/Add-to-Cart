import React from 'react'

const ProductCard = ({data,del,updatequantity }) => {
  return (
    <div className=' px-4 py-2 w-56 flex flex-col justify-between items-center rounded-2xl shadow-2xl' >
      
        <img className='w-30 object-cover mb-1' src={data.image} alt="" />
      
      <div className='  flex items-center gap-2  w-52  '>

      <div className='w-34 pl-1.5 text-left '>
        <h1 className=' font-semibold '>{data.title}</h1>
        <h3 className='font-normal'>Quantity : {data.quantity}</h3>
        <h2 className='text-green-900 font-semibold'>$ {data.price}</h2>
      </div>
      

      <div className='flex flex-col gap-2.5 w-23'>

          <button onClick={()=>{
            del(data.id)
          }} className='bg-red-600 rounded px-2 py-0.5'>Delete</button>
          
          <div className='flex  border rounded  bg-blue-100 '><button className='hover:bg-blue-200 px-3 ' onClick={()=>{
            updatequantity(data.id,data.quantity - 1)
          }}>-</button><h1 className='px-1'>{data.quantity}</h1><button className='hover:bg-blue-200 px-3' onClick={()=>{
            updatequantity(data.id,data.quantity + 1) 
          }}>+</button>
      </div>
      
      </div>
      
    </div>
    </div>
  )
}

export default ProductCard
