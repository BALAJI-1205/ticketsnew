import logo from './assets/logo.jpg'
import Content from './components/Content'
import Cards from './components/cards'
const APP=()=>{
  const nav=[{lin:"home"},{lin:"about"},{lin:"contact"},{lin:"help"}]
  return(
    <>
    <nav>
    <div className="bg-blue-200 text-white flex justify-between items-center">
      <div>
        <img className="w-9  h-9 mt-0 pt-0 rounded-2xl" src={logo} alt='logo'/>
      </div>
      <div className='flex items-center gap-3 text-black'>
        {nav.map((e,index)=>(
         <a href={e.lin} key={index} className="hover:bg-white p-1 rounded-2xl w-30 hover:text-black text-white text-center ">{e.lin}</a>
        ))}
      </div>
    </div>
    </nav>
    <main>
      <Content/>
    </main>
    <section>
      <Cards/>
    </section>
    
      </>
  )
}
export default APP
