import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export const useAuthCheck = (move) => {  // move 파라미터 설정
    const { data: session, status } = useSession()
    const router = useRouter()

    useEffect(() => {
        if (status === 'unauthenticated') {
            if(move){  // move 파라미터에 따라 라우팅
                router.replace('/account/signin')
            }            
        }
    }, [status, router])

    return { session, router }
}