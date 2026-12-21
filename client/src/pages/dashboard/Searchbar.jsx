import { Search, X } from "lucide-react"
import { useState } from "react"

const Searchbar = ({placeholder = 'Search...', onSearch}) => {
  const[query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if(onSearch)
  }

  return (
    <div>
      <input 
      placeholder="Type to Search..."
      
      />
    </div>
  )
}

export default Searchbar