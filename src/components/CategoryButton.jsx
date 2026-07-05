import { useDispatch } from "react-redux";
import { setCategoryFilter } from "../features/filters/filtersSlice";
import { useSelector } from "react-redux";
import Button from "react-bootstrap/Button";
const CategoryButton = ({ category, isSelected }) => {
  const dispatch = useDispatch();

  return (
    <Button
      type="button"
      variant="outline-secondary"
      className={`genre-filter ${isSelected ? "is-active" : ""}`}
      onClick={() => dispatch(setCategoryFilter(category.value))}
    >
      {category.label}
    </Button>
  );
};
export default CategoryButton;
