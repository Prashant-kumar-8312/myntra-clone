import Header from "../components/Header";
import Footer from "../components/Footer";
import BagSummary from "../components/BagSummary";
import BagItem from "../components/BagItem";
import { useSelector } from "react-redux";

const Bag = () => {

  const bagSummaryStore=useSelector(store => store.bagItems );




  const bag=  useSelector(state => state.bagItems);
    const items=useSelector(state => state.items);
    const finalItems = items.filter(item => {
      const itemIndex = bag.indexOf(item.id);
      return itemIndex >= 0;
    })

    


  
    return (
        <>
        
        

    <main>
    
      <div class="bag-page">
        <div class="bag-items-container">
          {/* finalItems.length === 0 ? <div class="empty-bag-message">Your bag is empty</div> :<BagItem items={finalItems} /> */}

       {finalItems.map(item => <BagItem key={item.id} item={item} />)}

        </div>


         {bagSummaryStore.length === 0 ? <div class="empty-bag-message">Your bag is empty</div> : <BagSummary />}
       

      </div>
    </main>


    
        </>
    );
}

export default Bag;