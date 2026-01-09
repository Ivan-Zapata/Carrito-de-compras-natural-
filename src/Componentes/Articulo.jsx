import React from 'react'


const Articulo = ({arti, AgregarCarrito}) => {

  const{id, name, image, description, price} = arti

  return (
    <div className='articulo'>
      <div className='card'>
        <img className='img-articulo' src={`/img/${image}.PNG`} alt="imagen articulo" />
        <h1>{name}</h1>
        <p className='descripcion-articulo'>{description}</p>
        <p className='precio-articulo'>€{price}</p>
        <button
          type='button'
          className='bnt-articulo'
          onClick={() => AgregarCarrito(arti)}
        >Agregar a carrito</button>
      </div>
    </div>
  )
}

export default Articulo
