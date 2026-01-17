import { useDispatch } from "react-redux";
import { bagItemsAction } from "../Store/bagSlice";




const HomeItem = ({item}) => {

    const dispatch  = useDispatch();

        const additem  = (id) => {
           

        dispatch(bagItemsAction.addItems(id));


        
    }

   

    return (
        <>

         <div class="item-container">
      <img class="item-image" src={item.image} alt="item image" />
      <div class="rating">
          {item.rating.stars} ⭐ | {item.rating.count}
      </div>
      <div class="company-name">{item.company}</div>
      <div class="item-name">{item.item_name}</div>
      <div class="price">
          <span class="current-price">Rs {item.current_price}</span>
          <span class="original-price">Rs {item.original_price}</span>
          <span class="discount">({item.discount_percentage}% OFF)</span>
      </div>
      <button class="btn-add-bag" onClick={() => additem(item.id)}>Add to Bag</button>
    </div>
        
        </>
    )
}

export default HomeItem;