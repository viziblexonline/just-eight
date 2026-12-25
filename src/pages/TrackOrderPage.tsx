import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { readStorage } from '../lib/storage'
import { formatDate, formatPrice } from '../lib/format'
import type { OrderSummary } from '../types'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'

const ORDER_KEY = 'just-eight-last-order'
const ORDERS_KEY = 'just-eight-orders'

export function TrackOrderPage() {
  const [orderId, setOrderId] = useState('')
  const [email, setEmail] = useState('')
  const [result, setResult] = useState<OrderSummary | null | undefined>(
    undefined,
  )

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const id = orderId.trim().toUpperCase()
    const mail = email.trim().toLowerCase()
    const last = readStorage<OrderSummary | null>(ORDER_KEY, null)
    const history = readStorage<OrderSummary[]>(ORDERS_KEY, [])
    const pool = [...history, ...(last ? [last] : [])]
    const match = pool.find(
      (order) =>
        order.id.toUpperCase() === id &&
        order.form.email.trim().toLowerCase() === mail,
    )
    setResult(match ?? null)
  }

  return (
    <div className="container-je py-10 md:py-16">
      <p className="text-[11px] uppercase tracking-[0.2em] text-mute">Help</p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">
        Track order
      </h1>
      <p className="mt-4 max-w-xl text-sm leading-relaxed text-mute">
        Enter the order reference from your confirmation and the email used at
        checkout. Demo orders are stored in this browser.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-10 max-w-md space-y-4 border border-line p-6"
      >
        <Input
          label="Order reference"
          name="orderId"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          placeholder="JE-12345678"
          required
        />
        <Input
          label="Email"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Button type="submit">Find order</Button>
      </form>

      {result === null ? (
        <p className="mt-6 text-sm text-mute">
          No matching order in this browser. Check the reference or{' '}
          <Link to="/contact" className="underline underline-offset-4">
            contact us
          </Link>
          .
        </p>
      ) : null}

      {result ? (
        <div className="mt-8 max-w-lg border border-line p-6">
          <p className="text-[11px] uppercase tracking-[0.16em] text-mute">
            Found
          </p>
          <h2 className="mt-2 text-2xl font-medium">{result.id}</h2>
          <p className="mt-2 text-sm text-mute">
            Placed {formatDate(result.createdAt)} · {formatPrice(result.total)}
          </p>
          <p className="mt-4 text-sm">
            Status: <span className="font-medium">Confirmed (demo)</span>
          </p>
          <Link
            to={`/order-confirmation/${result.id}`}
            className="mt-6 inline-block text-sm underline underline-offset-4"
          >
            View confirmation
          </Link>
        </div>
      ) : null}
    </div>
  )
}
