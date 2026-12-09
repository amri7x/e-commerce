type ProductFiltersProps = {
    categories: string[]
    brands: string[]
    selectedCategory: string
    selectedBrand: string
    onCategoryChange: (category: string) => void
}

export const ProductFilters = ({
    categories,
    brands,
    selectedCategory,
    selectedBrand,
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
        <select
            value={selectedBrand}
        >

        </select>
    </>