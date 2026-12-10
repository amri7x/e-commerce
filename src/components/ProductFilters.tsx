type ProductFiltersProps = {
    categories: string[]
    selectedCategory: string
    onCategoryChange: (category: string) => void
}

export const ProductFilters = ({
    categories,
    selectedCategory,
    onCategoryChange
}: ProductFiltersProps) =>
    <>
        <select
            value={selectedCategory}
            onChange={e => onCategoryChange(e.target.value)}
        >
            <option value="">All Categories</option>
            {
                categories.map(category => 
                    <option
                        key={category}
                        value={category}
                    >
                        {category}
                    </option>
                )
            }
        </select>
    </>