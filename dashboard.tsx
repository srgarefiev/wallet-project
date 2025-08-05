import { useSession, useUser } from '@supabase/auth-helpers-react'

export default function Dashboard() {
  const session = useSession()
  const user = useUser()

  if (!session) return <p>Загрузка...</p>

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Добро пожаловать, {user?.email}</h1>

      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="p-4 border rounded shadow">
          <h2 className="text-lg font-semibold">Баланс</h2>
          <p>BTC: 0.05</p>
          <p>ETH: 1.2</p>
          <p>USDT: 500</p>
        </div>
        <div className="p-4 border rounded shadow">
          <h2 className="text-lg font-semibold">Распределение активов</h2>
          <ul>
            <li>BTC — 5%</li>
            <li>ETH — 30%</li>
            <li>USDT — 65%</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
