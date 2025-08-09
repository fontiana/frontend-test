import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type PropsWithChildren
} from 'react'

export interface ListItem {
  name: string
  symbols: string[]
}
export interface ListContextType {
  lists: ListItem[]
  selectedListName: string | null
  selectedList: ListItem | null
  addList: (name: string) => boolean
  addSymbolsToList: (listName: string, newSymbols: string[]) => void
  selectList: (name: string) => void
  isLoading: boolean
}

const ListContext = createContext<ListContextType>({
  lists: [],
  selectedListName: null,
  selectedList: null,
  addList: () => false,
  addSymbolsToList: () => {},
  selectList: () => {},
  isLoading: false
})

export const ListProvider = ({ children }: PropsWithChildren) => {
  const [lists, setLists] = useState<ListItem[]>([])
  const [selectedListName, setSelectedListName] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)

  const addList = useCallback(
    (name: string): boolean => {
      const listExists = lists.some(list => list.name === name)
      if (listExists) {
        console.warn(`The list "${name}" is already created.`)
        return false
      }
      const newList: ListItem = { name, symbols: [] }
      setLists(prevLists => {
        const updatedLists = [...prevLists, newList]

        setSelectedListName(newList.name)
        return updatedLists
      })
      return true
    },
    [lists]
  )

  const addSymbolsToList = useCallback(
    (listName: string, newSymbols: string[]): void => {
      setLists(prevLists =>
        prevLists.map(list =>
          list.name === listName
            ? {
                ...list,
                symbols: Array.from(new Set([...list.symbols, ...newSymbols]))
              }
            : list
        )
      )
    },
    []
  )

  const selectList = useCallback(
    (name: string): void => {
      const listExists = lists.some(list => list.name === name)
      if (listExists) {
        setSelectedListName(name)
      } else {
        console.warn(`The list "${name}" not found on selection.`)
      }
    },
    [lists]
  )

  const selectedList = selectedListName
    ? lists.find(list => list.name === selectedListName) || null
    : null

  const contextValue: ListContextType = {
    lists,
    selectedListName,
    selectedList,
    addList,
    addSymbolsToList,
    selectList,
    isLoading
  }

  useEffect(() => {
    try {
      const storedData = localStorage.getItem('my_lists_data')
      if (storedData) {
        const parsedData = JSON.parse(storedData)

        const loadedLists: ListItem[] = parsedData.lists || []
        const loadedSelectedListName: string | null =
          parsedData.selectedListName || null

        setLists(loadedLists)

        if (
          loadedSelectedListName &&
          loadedLists.some(list => list.name === loadedSelectedListName)
        ) {
          setSelectedListName(loadedSelectedListName)
        } else if (loadedLists.length > 0) {
          setSelectedListName(loadedLists[loadedLists.length - 1].name)
        } else {
          setSelectedListName(null)
        }
      }
    } catch (error) {
      console.error('Error on Local Storage:', error)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    if (!isLoading) {
      try {
        const dataToSave = {
          lists,
          selectedListName
        }
        localStorage.setItem('my_lists_data', JSON.stringify(dataToSave))
      } catch (error) {
        console.error('Error on Local Storage:', error)
      }
    }
  }, [lists, selectedListName, isLoading])

  return (
    <ListContext.Provider value={contextValue}>{children}</ListContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useList = () => useContext(ListContext)
