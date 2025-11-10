import React from 'react';

interface FilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  minPrice: string;
  maxPrice: string;
  onMinPriceChange: (price: string) => void;
  onMaxPriceChange: (price: string) => void;
}

const categories = ['Tất cả', 'Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

const Filter: React.FC<FilterProps> = ({
  selectedCategory,
  onCategoryChange,
  minPrice,
  maxPrice,
  onMinPriceChange,
  onMaxPriceChange
}) => {
  return (
    <div style={{ margin: '20px 0', display: 'flex', gap: '20px', alignItems: 'center' }}>
      <div>
        <label>Danh mục: </label>
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          style={{ padding: '5px' }}
        >
          {categories.map(category => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>Giá từ: </label>
        <input
          type="number"
          placeholder="Giá thấp nhất"
          value={minPrice}
          onChange={(e) => onMinPriceChange(e.target.value)}
          style={{ padding: '5px', width: '120px', marginRight: '10px' }}
        />
        <span> - </span>
        <input
          type="number"
          placeholder="Giá cao nhất"
          value={maxPrice}
          onChange={(e) => onMaxPriceChange(e.target.value)}
          style={{ padding: '5px', width: '120px', marginLeft: '10px' }}
        />
      </div>
    </div>
  );
};

export default Filter;