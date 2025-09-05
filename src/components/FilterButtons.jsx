import React from 'react'

const FilterButtons = ({ filter, onFilterChange, todosCount, activeCount }) => {
  return (
    <div className="filters">
      <button 
        className={filter === 'all' ? 'active' : ''}
        onClick={() => onFilterChange('all')}
      >
        All ({todosCount})
      </button>
      <button 
        className={filter === 'active' ? 'active' : ''}
        onClick={() => onFilterChange('active')}
      >
        Active ({activeCount})
      </button>
      <button 
        className={filter === 'completed' ? 'active' : ''}
        onClick={() => onFilterChange('completed')}
      >
        Completed ({todosCount - activeCount})
      </button>
    </div>
  )
}

export default FilterButtons