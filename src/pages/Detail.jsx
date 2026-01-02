import { useParams } from "react-router-dom";
import DetailProduct from "../components/ProductDetail";
import { useGetProductByIdQuery } from "../redux/services/ecommerce/ecommerceApi";

export default function DetailPage() {

    const { proId } = useParams();
    console.log("The product id: ", proId)

    const {data} = useGetProductByIdQuery(proId);
    const productById=data;

    return (
        <>
          
            <DetailProduct
               title={productById?.title}
               image={productById?.images}
               desc={productById?.desc}
               price={productById?.price}
            />
        </>
    )
}


