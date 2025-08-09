export const getExchangeInfo = async () => {
  try {
    const baseUrl = import.meta.env.VITE_BINANCE_API
    const response = await fetch(`${baseUrl}/exchangeInfo`)

    if (!response.ok) {
      throw new Error(`Error on exchangeInfo: ${response.statusText}`)
    }

    return await response.json()
  } catch (error) {
    console.error('Error on getExchangeInfo:', error)
    throw error
  }
}
