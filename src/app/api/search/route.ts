import { CLIENTS, RETAINERS, DELIVERABLES, PAYMENTS } from '@/lib/data'
import { NextRequest } from 'next/server'
import { Client, Deliverable, Payment, Retainer } from '@/lib/types'

type SearchableItem = Client | Retainer | Deliverable | Payment

export async function GET(request: NextRequest): Promise<Response> {
  console.log(JSON.stringify({ route: '/api/search', method: 'GET', ts: Date.now() }))
  try {
    const { searchParams } = request.nextUrl
    const query = searchParams.get('q')?.toLowerCase() || ''
    const type = searchParams.get('type')?.toLowerCase()

    let results: SearchableItem[] = []

    if (!query) {
      // If query is empty, return first 5 clients as default "recent" or "popular"
      results = CLIENTS.slice(0, 5)
      return Response.json({
        ok: true,
        data: { results: results, total: results.length, query: query },
      })
    }

    const allData: SearchableItem[] = [
      ...CLIENTS,
      ...RETAINERS,
      ...DELIVERABLES,
      ...PAYMENTS,
    ]

    const filteredResults = allData.filter((item) => {
      if (type && !item.id.startsWith(type.slice(0, 3))) {
        // Basic type filtering based on ID prefix for demo data
        // For more robust filtering, a 'type' property on each item would be better
        if (type === 'client' && !item.id.startsWith('cl_')) return false;
        if (type === 'retainer' && !item.id.startsWith('ret_')) return false;
        if (type === 'deliverable' && !item.id.startsWith('del_')) return false;
        if (type === 'payment' && !item.id.startsWith('pay_')) return false;
      }

      if ('name' in item && item.name.toLowerCase().includes(query)) return true
      if ('description' in item && item.description?.toLowerCase().includes(query)) return true // Deliverable
      if ('notes' in item && item.notes?.toLowerCase().includes(query)) return true // Retainer, Payment
      if ('contactPerson' in item && item.contactPerson?.toLowerCase().includes(query)) return true // Client
      if ('contactEmail' in item && item.contactEmail?.toLowerCase().includes(query)) return true // Client
      if ('transactionId' in item && item.transactionId?.toLowerCase().includes(query)) return true // Payment
      return false
    })

    results = filteredResults.slice(0, 20) // Max 20 results

    return Response.json({
      ok: true,
      data: { results: results, total: results.length, query: query },
    })
  } catch (e: unknown) {
    console.error(JSON.stringify({ route: '/api/search', error: String(e), ts: Date.now() }))
    return Response.json({ ok: false, error: String(e) }, { status: 500 })
  }
}