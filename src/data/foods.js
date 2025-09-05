import abImage from '../assets/ab.jpg'; // ✅ Import image at the top
import cdImag from '../assets/cd.jpg'; // ✅ Import another image if needed
import efImg from '../assets/ef.jpg'; // ✅ Import another image if needed

const foods = [
  {
    id: 1,
    name: "Chicken Burger",
    price: 250,
    image: abImage // ✅ Use the imported image
  },
  {
    id: 2,
    name: "Pizza Margherita",
    price: 500,
    image: cdImag
  },
  {
    id: 3,
    name: "Fried Rice",
    price: 300,
    image: efImg
  }
];

export default foods;
