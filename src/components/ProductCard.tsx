interface IProps {}

// const Alert: FC<IProps> = ({ title }) => {
const ProductCard = ({}: IProps) => {
  return (
    <div className="border border-white text-white rounded-md text">
      <span>Product Card</span>
    </div>
  );
};

export default ProductCard;
