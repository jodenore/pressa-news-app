import Form from "react-bootstrap/Form";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import {
  selectCountryFilter,
  setCountryFilter,
} from "../features/filters/filtersSlice";
import { Globe2 } from "lucide-react";
import { fetchArticles } from "../features/articles/articlesSlice";

const CountryFilters = ({ countries }) => {
  const dispatch = useDispatch();
  const selectedCountry = useSelector(selectCountryFilter);

  function handleCountryChange(event) {
    const country = event.target.value;

    if (country === selectedCountry) return;

    dispatch(setCountryFilter(country));
    dispatch(fetchArticles());
  }

  return (
    <div className="country-filter">
      <Globe2 size={17} />
      <Form.Select value={selectedCountry} onChange={handleCountryChange}>
        {countries.map((country) => (
          <option value={country.value} key={country.value}>
            {country.label}
          </option>
        ))}
      </Form.Select>
    </div>
  );
};
export default CountryFilters;
