import Navbar from "../Components/Navbar";
import MenuCard from "../Components/menuCard";


const items = [
  {
    name: "Espresso",
    price: 350,
    image: "/images/espresso.jpg",
    category: "Coffee",
  },
  {
    name: "Latte",
    price: 450,
    image: "/images/latte.jpg",
    category: "Coffee",
  },
  {
    name: "Mocha",
    price: 500,
    image: "/images/mocha.jpg",
    category: "Coffee",
  },
  {
    name: "Cappuccino",
    price: 450,
    image: "/images/cappuccino.jpg",
    category: "Coffee",
  },
  {
    name: "Americano",
    price: 400,
    image: "/images/americano.jpg",
    category: "Coffee",
  },
  {
    name: "Cheesecake",
    price: 650,
    image: "/images/cheesecake.jpg",
    category: "Dessert",
  },
  {
    name: "Butter Croissant",
    price: 300,
    image: "/images/croissant.jpg",
    category: "Bakery",
  },
  {
    name: "Club Sandwich",
    price: 700,
    image: "/images/sandwich.jpg",
    category: "Snacks",
  },
];

export default function Menu(){

return(

<>
<Navbar />

<div className="bg-[#F8F4EF] min-h-screen p-10">


<div className="text-center mb-14">

  <p className="uppercase tracking-[4px] text-[#C89B3C] font-semibold">
    Freshly Prepared
  </p>

  <h1 className="text-5xl md:text-6xl font-bold text-[#4E342E] mt-3">
    Our Signature Menu
  </h1>

  <p className="text-gray-600 mt-4">
    Coffee, desserts and freshly baked treats made with love.
  </p>

</div>


<div className="grid md:grid-cols-3 gap-8">


{
items.map((item,index)=>(

<MenuCard
key={index}
name={item.name}
price={item.price}
image={item.image}
/>

))
}


</div>

</div>

</>

)

}