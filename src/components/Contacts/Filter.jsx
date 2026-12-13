import { useDispatch } from "react-redux";
import { addQuery } from "../../redux/filtersSlice";
import { useState } from "react";

export function Filter() {
    const [query, setQuery] = useState("")
    const dispatch = useDispatch();
    const handleFilter = (e) => {
        const value = e.target.value;
        setQuery(value);
        dispatch(addQuery(value));

    }
  return (
    <div>
      <p>Find contacts by name</p>
      <input value={query} type="text" onChange={handleFilter} />
    </div>
  );
}
