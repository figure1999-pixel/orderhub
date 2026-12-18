type Props = {
  q: string
  category: string
  sort: string
  categories: string[]
  onChange: (key: 'q' | 'category' | 'sort', value: string) => void
}

const field = 'w-full rounded border border-gray-300 bg-white px-3 py-2'
const label = 'mb-1 block text-sm font-medium'

export function ProductFilters({ q, category, sort, categories, onChange }: Props) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <div>
        <label htmlFor="search" className={label}>
          Search
        </label>
        <input
          id="search"
          type="search"
          value={q}
          onChange={(e) => onChange('q', e.target.value)}
          placeholder="Search products"
          className={field}
        />
      </div>
      <div>
        <label htmlFor="category" className={label}>
          Category
        </label>
        <select
          id="category"
          value={category}
          onChange={(e) => onChange('category', e.target.value)}
          className={field}
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="sort" className={label}>
          Sort by
        </label>
        <select
          id="sort"
          value={sort}
          onChange={(e) => onChange('sort', e.target.value)}
          className={field}
        >
          <option value="">Default</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="name">Name A to Z</option>
        </select>
      </div>
    </div>
  )
}