import React from 'react'

function Cart() {
  return (
    <div>
       <section className="p-6">
        <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
        <div className="bg-white p-4 rounded shadow">
          <p className="text-gray-500">Your cart is empty.</p>
        </div>
      </section>
    </div>
  )
}

export default Cart
