import Map from './Map'
import './Product.css'
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart } from '../redux/CartSlice';


const Product = () => {
    const cartProducts = useSelector((state) => state.cart.cartItems)
    const dispatch = useDispatch();
    const addCart = (item1) => {
        dispatch(addToCart(item1))
    }
    const deleteCart = (item1) => { 
        dispatch(removeFromCart(item1.id))
    }




    return (
        <div>
            <div class="row">
                {Map.map((item1) => (
                    <div class="col" key={item1.id}>
                        <div class="card" >
                            <img src={item1.img} width={300} height={300} />
                            <div class="card-body">
                                <h5 class="card-title">{item1.title} </h5>
                                <p class="card-text">{item1.price} </p>

                                {cartProducts.find(Items => Items.id === item1.id) ? (
                                    <button onClick={() => { deleteCart(item1) }}>Remove from Cart</button>)
                                    :
                                    (<button onClick={() => { addCart(item1) }}>Add to Cart</button>)}






                            </div>
                        </div>
                    </div>


                ))}


            </div>


        </div>
    )
}


export default Product