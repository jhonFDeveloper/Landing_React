import CartIcon from "../assets/cart_icon.png";

const CartWidget = () => {
  return (
    <div className="cart-widget">
      <img src={CartIcon} className="cart-icon" alt="cart-icon" />     
      <span className="cart-count">0</span>
    </div>
  );
};

export default CartWidget;