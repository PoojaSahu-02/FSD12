//xhr(xmlHTTPRequest)
//fetch api(ES6 - 2015)
//axios - (third party libarary)

import { useState, useEffect } from 'react'
import axios from 'axios'
// import './fetchdata.css'
const getPageNumbers = (currentPage, totalPages) => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  const pages = [1]
  const start = Math.max(2, currentPage - 1)
  const end = Math.min(totalPages - 1, currentPage + 1)

  if (start > 2) {
    pages.push('...')
  }
  for (let page = start; page <= end; page += 1) {
    pages.push(page)
  }
  if (end < totalPages - 1) {
    pages.push('...')
  }

  pages.push(totalPages)
  return pages
}

const FetchData1 = () => {
  const [comments, setComment] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)

  useEffect(() => {
    const getComments = async () => {
      const response = await axios.get('https://jsonplaceholder.typicode.com/comments')
      setComment(response.data)
    }
    getComments()
  }, [])

  const totalPages = Math.max(1, Math.ceil(comments.length / itemsPerPage))
  const safePage = Math.min(currentPage, totalPages)
  const startIndex = (safePage - 1) * itemsPerPage
  const endIndex = Math.min(startIndex + itemsPerPage, comments.length)
  const paginatedComments = comments.slice(startIndex, endIndex)
  const pageNumbers = getPageNumbers(safePage, totalPages)

  const handleItemsPerPageChange = (event) => {
    setItemsPerPage(Number(event.target.value))
    setCurrentPage(1)
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Comments
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Fetched from JSONPlaceholder API
            </p>
          </div>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 text-sm text-slate-600">
              <span>Rows:</span>
              <select
                value={itemsPerPage}
                onChange={handleItemsPerPageChange}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-sm font-medium text-slate-700 shadow-xs focus:border-blue-500 focus:outline-none"
              >
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
            </label>
            <span className="inline-flex w-fit items-center rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">
              {comments.length} items
            </span>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-100 text-xs font-semibold uppercase tracking-wider text-slate-600">
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Body</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {comments.length === 0 ? (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-4 py-8 text-center text-slate-500"
                    >
                      Loading comments...
                    </td>
                  </tr>
                ) : (
                  paginatedComments.map((ele) => (
                    <tr
                      key={ele.id}
                      className="transition-colors odd:bg-white even:bg-slate-50/60 hover:bg-blue-50/70"
                    >
                      <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-900">
                        <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-700">
                          #{ele.id}
                        </span>
                      </td>
                      <td className="min-w-48 px-4 py-3 font-medium text-slate-800 capitalize">
                        {ele.name}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-blue-600">
                        {ele.email}
                      </td>
                      <td className="min-w-72 px-4 py-3 leading-relaxed text-slate-600">
                        {ele.body}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {comments.length > 0 && (
            <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 bg-slate-50/70 px-4 py-3 sm:flex-row">
              <p className="text-sm text-slate-600">
                Showing <span className="font-semibold text-slate-900">{startIndex + 1}</span> to{' '}
                <span className="font-semibold text-slate-900">{endIndex}</span> of{' '}
                <span className="font-semibold text-slate-900">{comments.length}</span> comments
              </p>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                  disabled={safePage === 1}
                  className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Previous
                </button>

                {pageNumbers.map((page, index) =>
                  page === '...' ? (
                    <span
                      key={`ellipsis-${index}`}
                      className="px-2 py-1 text-xs font-medium text-slate-500"
                    >
                      ...
                    </span>
                  ) : (
                    <button
                      key={page}
                      type="button"
                      onClick={() => setCurrentPage(page)}
                      className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                        safePage === page
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {page}
                    </button>
                  )
                )}

                <button
                  type="button"
                  onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                  disabled={safePage === totalPages}
                  className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
export default FetchData1
