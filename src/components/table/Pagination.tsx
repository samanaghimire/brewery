import React from 'react'

const Pagination = ({table}:any) => {
  return (
      <div>           
        <button
        onClick={() => table.previousPage()}
        disabled={!table.getCanPreviousPage()}
        >
        {'<'}
        </button>
        <button
        onClick={() => table.nextPage()}
        disabled={!table.getCanNextPage()}
        >
        {'>'}
        </button>
        <select
        value={table.getState().pagination.pageSize}
        onChange={e => {
            table.setPageSize(Number(e.target.value))
        }}
        >
        {[10, 20, 30, 40, 50].map(pageSize => (
            <option key={pageSize} value={pageSize}>
            {pageSize}
            </option>
        ))}
        </select>
    </div>
  )
}

export default Pagination