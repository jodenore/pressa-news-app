import { useSelector } from "react-redux";
import { selectCategoryFilter } from "../features/filters/filtersSlice";
import CategoryButton from "./CategoryButton";

const CategoryFilterList = ({ categories }) => {
  const selectedCategory = useSelector(selectCategoryFilter);

  return (
    <div className="genre-filters">
      {categories.map((category) => {
        const isSelected = selectedCategory === category.value;

        return (
          <CategoryButton
            category={category}
            isSelected={isSelected}
            key={category.value}
          />
        );
      })}
    </div>
  );
};
export default CategoryFilterList;
