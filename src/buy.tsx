'use client'

import { useCart } from '@useyampi/store-components/cart'
import { useState } from 'react'

// Só o id, o nome e o texto: o que a ilha recebe vai inteiro para o navegador, em cada card.
export function QtyBuy({ skuId, name, label }: { skuId: number; name: string; label: string }) {
  const cart = useCart()
  // O campo guarda texto: assim dá para apagar e digitar outro número.
  const [typed, setTyped] = useState('1')
  const quantity = Math.min(999, Math.max(1, Math.trunc(Number(typed)) || 1))

  return (
    <div className="qty-buy">
      <div className="qty" role="group" aria-label={`Quantidade de ${name}`}>
        <button type="button" aria-label="Diminuir" disabled={quantity <= 1} onClick={() => setTyped(String(quantity - 1))}>
          −
        </button>
        <input type="number" inputMode="numeric" min={1} max={999} value={typed} aria-label="Quantidade" onChange={(event) => setTyped(event.target.value)} onBlur={() => setTyped(String(quantity))} />
        <button type="button" aria-label="Aumentar" disabled={quantity >= 999} onClick={() => setTyped(String(quantity + 1))}>
          +
        </button>
      </div>
      <button className="button qty-add" disabled={cart.busy} onPointerEnter={cart.warm} onClick={() => cart.add([{ skuId, quantity }])} aria-label={`${label}: ${quantity} × ${name}`}>
        {label}
      </button>
    </div>
  )
}
