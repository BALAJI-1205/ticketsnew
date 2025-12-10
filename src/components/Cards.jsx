import React from 'react'
import master from '../assets/1.jpg'
import theri from '../assets/2.jpg'
import bigil from '../assets/3.jpg'
const Cards = () => {
    const gets=[{id:1,img:master ,movie:"master",hero:"vijay"},
        {id:2,img:theri ,movie:"theri",hero:"vijay"},
        {id:3,img:bigil ,movie:"bigil",hero:"vijay"}
    ]
  return (

    <>
    <div className='bg-gray-300 h-100 p-5 flex justify-around items-center'>

    {gets.map((e)=>(
         <div className='bg-black w-70 h-70 text-white rounded p-5 flex flex-col gap-4'key={e.id}>
            <img className='h-20' src={e.img} alt={e.img}/>
            <h1>{e.movie}</h1>
            <p>{e.hero}</p>
            <div className='text-center'><button className="bg-amber-200 p-2 font-bold rounded-2xl text-black text-center">GETTICKETS</button></div>

        </div>

    ))}
    </div>
    </>
  )
}

export default Cards