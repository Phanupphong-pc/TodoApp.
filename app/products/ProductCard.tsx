import Image from "next/image"

interface ProductItem {
    id: number;
    title: string;
    price: number;
    image: string;
  }
  interface ProductProps {
    product : ProductItem;
  }
const ProductCard = ({product}: ProductProps) => {
  return (
    <div className=" rounded-2xl p-2 mt-4 shadow-xl">
      <div className="flex flex-col items-center">
        <Image src={product.image}  alt="product" width={100} height={200} >

        </Image>
        <div className="">
            <h2 className="text-xs font-bold mt-2 " >{product.title}</h2>
            <div className="flex gap-2 items-end">
            <h2 className="text-blue-600 font-bold pr-2">{product.price}</h2>
            <h2 className="bg-blue-600 p-1.5 rounded-3xl text-xs text-white">Add to Card</h2>
            </div>
        </div>
    </div>
    </div>
  )
}
export default ProductCard