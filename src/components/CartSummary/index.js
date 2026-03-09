import {useState} from 'react'
import Popup from 'reactjs-popup'
import CartContext from '../../context/CartContext'

import 'reactjs-popup/dist/index.css'
import './index.css'

const CartSummary = () => {
  const [paymentMethod, setPaymentMethod] = useState('')
  const [orderPlaced, setOrderPlaced] = useState(false)

  const onSelectPayment = event => {
    setPaymentMethod(event.target.value)
  }

  const onConfirmOrder = () => {
    if (paymentMethod === 'COD') {
      setOrderPlaced(true)
    }
  }

  return (
    <CartContext.Consumer>
      {value => {
        const {cartList} = value
        const totalItems = cartList.length

        const totalCost = cartList.reduce(
          (acc, item) => acc + item.price * item.quantity,
          0,
        )

        return (
          <div className="cart-summary-container">
            <h1 className="order-total-value">
              <span className="order-total-label">Order Total:</span> Rs{' '}
              {totalCost}/-
            </h1>

            <p className="total-items">{totalItems} Items in cart</p>

            <Popup
              modal
              trigger={
                <button type="button" className="checkout-button">
                  Checkout
                </button>
              }
            >
              {close => (
                <div className="payment-popup">
                  <h1>Select Payment Method</h1>

                  <div className="payment-options">
                    <label>
                      <input type="radio" disabled />
                      Card
                    </label>

                    <label>
                      <input type="radio" disabled />
                      Net Banking
                    </label>

                    <label>
                      <input type="radio" disabled />
                      UPI
                    </label>

                    <label>
                      <input type="radio" disabled />
                      Wallet
                    </label>

                    <label>
                      <input
                        type="radio"
                        name="payment"
                        value="COD"
                        onChange={onSelectPayment}
                      />
                      Cash on Delivery
                    </label>
                  </div>

                  <div className="payment-summary">
                    <p>Total Items: {totalItems}</p>
                    <p>Total Price: Rs {totalCost}/-</p>
                  </div>

                  <button
                    type="button"
                    className="confirm-button"
                    disabled={paymentMethod !== 'COD'}
                    onClick={onConfirmOrder}
                  >
                    Confirm Order
                  </button>

                  {orderPlaced && (
                    <p className="success-message">
                      Your order has been placed successfully
                    </p>
                  )}
                </div>
              )}
            </Popup>
          </div>
        )
      }}
    </CartContext.Consumer>
  )
}

export default CartSummary
