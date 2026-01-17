import { useSelector } from "react-redux"
import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { itemsActions } from "../Store/itemsSlice";
import { fetchStatusActions } from "../Store/fetchStatusSlice";


const FetchItems = () => {
    const fetchStatus = useSelector(store => store.fetchStatus);
    const dispatch = useDispatch();


    useEffect(() => {
       if(fetchStatus.fetchDone){
        return;
       }

       const controller=new AbortController();
       const signal=controller.signal;

      //  dispatch( fetchStatusActions.markFetchStarted());

       fetch("http://localhost:8080/items" , {signal})
          .then((res) => res.json())
          .then(({items}) => {
         //   dispatch(fetchStatusActions.markFetchDone());

           // dispatch(fetchStatusActions.markFetchFinished());
              dispatch(itemsActions.addInitialItems(items[0]));
            //  console.log(items);
          })

          return() => {
            controller.abort();

          }


    } , [fetchStatus]);

    

    

    

    



    return (

        <>
       
        
        </>
    )
 


}


export default FetchItems

