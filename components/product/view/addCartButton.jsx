'use client'

import { useAuthCheck } from "@/hooks/useAuthCheck"
import { useState } from "react"
import AddCartModal from "./addCartModal"
import { mutate } from "swr"

export default function AddCartButton({ pno }) {
    const { session, router } = useAuthCheck()

    const [show, setShow] = useState(false)

    const handleClickAdd = async (e) => {
        const param = {
            account: session?.user?.email,
            pno: pno,
            quantity: 1
        }

        const res = await fetch("/api/cart/change", {
            method: 'POST',
            body: JSON.stringify(param),
            headers: { "Content-Type": "application/json" }
        })

        setShow(() => true)

        const result = await res.json()

        mutate('/api/cart/list')
    }

    const closeModal = (value) => {
        setShow(() => false)
        if (value === 'c') {
            router.back()
        } else if (value === 'm') {
            router.push(`/mypage`)
        }
    }

    return (
        <>
            {show && <AddCartModal closeModal={closeModal}></AddCartModal>}
            <button onClick={handleClickAdd}
                className="w-full px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-200">
                구매하기
            </button>
        </>
    )
}