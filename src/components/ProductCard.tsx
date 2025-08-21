import Image from "./Image";
import Button from "./ui/Button";

interface IProps {}

// const Alert: FC<IProps> = ({ title }) => {
const ProductCard = ({}: IProps) => {
  return (
    <div className="border rounded-md p-2 flex flex-col">
      <Image
        alt="Product"
        className="rounded-md mb-2"
        imageUrl="https://images.unsplash.com/photo-1749045730526-7366e072279d?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGd2NzAlMjByZWR8ZW58MHx8MHx8fDA%3D"
      />
      <h3>Corvette</h3>
      <p>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Cum dolores
        recusandae voluptate ullam, iure culpa ducimus?
      </p>
      <div className="flex items-center my-4 space-x-2">
        <span className="w-5 h-5 bg-red-500 rounded-full cursor-pointer"></span>
        <span className="w-5 h-5 bg-blue-500 rounded-full cursor-pointer"></span>
        <span className="w-5 h-5 bg-purple-500 rounded-full cursor-pointer"></span>
      </div>

      <div className="flex items-center justify-between">
        <span>$500,000</span>
        <Image
          alt="Product"
          className="w-10 h-10 rounded-full object-center"
          imageUrl="https://images.unsplash.com/photo-1749045730526-7366e072279d?w=700&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGd2NzAlMjByZWR8ZW58MHx8MHx8fDA%3D"
        />
      </div>

      <div className=" flex items-center justify-between space-x-2 mt-5">
        <Button className="  bg-indigo-700">Edit</Button>
        <Button className="  bg-red-700 ">Delete</Button>
        <Button className="  bg-gray-500 ">Cancel</Button>
        <Button className="  bg-black ">Loading</Button>
      </div>
    </div>
  );
};

export default ProductCard;
