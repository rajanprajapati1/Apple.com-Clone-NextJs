"use client"
import { useApple } from '@/context/AppleContextProvider'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

const page = () => {
    const { Cart } = useApple();

    const totalPrice = Cart.map((total, index) => {
        const price = total.model?.full_price ? parseFloat(total.model.full_price.replace(/[^\d.]/g, '')) : 0;
        return price * (total?.quantity || 1);
    })
    const TotalPay = totalPrice.reduce((total, item) => {
        return total + item
    }, 0) || 0;

    return (
        <div className="w-full min-h-screen flex flex-col items-center py-20 px-4">
            <h1 className="text-4xl font-semibold mb-4 text-center">Thank you for your order.</h1>
            <p className="text-gray-500 mb-8 text-center text-sm">We'll send a confirmation email with your order details.</p>

            <div className="w-full max-w-4xl bg-white rounded-2xl shadow-sm border p-6 md:p-10">
                <div className="flex justify-between items-center mb-6 border-b pb-4">
                    <div>
                        <h2 className="text-lg font-medium text-black">Order Number</h2>
                        <p className="text-gray-500">W{Math.floor(Math.random() * 1000000000)}</p>
                    </div>
                    <Link href="/store" className="text-blue-500 hover:underline text-sm font-medium">Continue Shopping</Link>
                </div>

                {Cart.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="flex flex-col gap-6">
                            <h3 className="text-xl font-medium">Items Ordered</h3>
                            {Cart.map((item, index) => (
                                <div key={index} className="flex gap-4 border-b pb-4">
                                    <div className="w-24 h-24 relative bg-gray-50 rounded-lg flex items-center justify-center">
                                        {/* Assuming item.img exists based on Context, falling back to a placeholder */}
                                        <img src={item.img || "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-card-40-iphone15prohero-202309?wid=340&hei=264&fmt=p-jpg&qlt=95&.v=1693086290559"} alt={item.name} className="w-full h-full object-contain p-2" />
                                    </div>
                                    <div className="flex flex-col flex-1 justify-center">
                                        <h4 className="font-semibold text-base">{item.name}</h4>
                                        <p className="text-sm text-gray-500">Color: {item.color}</p>
                                        <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                    </div>
                                    <div className="flex items-center">
                                        <span className="font-medium text-sm">{item.model?.full_price}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="bg-gray-50 p-6 rounded-xl h-fit">
                            <h3 className="text-xl font-medium mb-6">Order Summary</h3>
                            <div className="flex justify-between mb-3 text-sm">
                                <span className="text-gray-600">Subtotal</span>
                                <span>₹{TotalPay.toLocaleString('en-IN')}.00</span>
                            </div>
                            <div className="flex justify-between mb-3 text-sm">
                                <span className="text-gray-600">Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className="flex justify-between mt-6 pt-4 border-t border-gray-200 font-semibold text-lg">
                                <span>Total</span>
                                <span>₹{TotalPay.toLocaleString('en-IN')}.00</span>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-12">
                        <h2 className="text-2xl font-semibold mb-4">Your bag is empty.</h2>
                        <Link href="/store" className="bg-blue-600 text-white px-6 py-2 rounded-full font-medium hover:bg-blue-700 transition-colors">Shop Now</Link>
                    </div>
                )}
            </div>
        </div>
    )
}

export default page