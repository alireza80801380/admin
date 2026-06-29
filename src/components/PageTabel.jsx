import React, { useEffect, useState } from "react";
import SpinerLoader from "./SpinerLoader";

const PageTable = ({
  data,
  dataInfo,
  numOfPage = 10,
  setButton,
  editId,
  modalId,
  setEditIds,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [tableData, setTableData] = useState([]);
  const [filteredData, setFilteredData] = useState();
  const [search, setSearch] = useState("");

  // فیلتر و صفحه‌بندی داده‌ها
  useEffect(() => {
    const start = (currentPage - 1) * numOfPage;
    const end = start + numOfPage;

    const filtered = search
      ? data.filter((item) =>
          item.title.toLowerCase().includes(search.toLowerCase())
        )
      : data;

    setFilteredData(filtered);
    setTableData(filtered.slice(start, end));
  }, [data, currentPage, search, numOfPage]);

  // تولید صفحات
  const totalPages = Math.ceil(filteredData?.length / numOfPage);
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  // کنترل صفحه قبل و بعد
  const handlePrev = (e) => {
    e.preventDefault();
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <div className="flex flex-col items-center">
      {/* جستجو */}
      <div className="w-full flex justify-between items-center mb-4">
        <div>
          {setButton && (
            <>
              <div className="flex w-3/12" style={{ direction: "ltr" }}>
                <input
                  type="text"
                  className="form-control"
                  placeholder="قسمتی از عنوان را وارد کنید"
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setCurrentPage(1); // بازنشانی صفحه هنگام جستجو
                  }}
                />
                <span className="input-group-text">جستجو</span>
              </div>
              <div className="col-2 col-md-6 col-lg-4 d-flex justify-content-end">
                <button
                  className="btn btn-success d-flex justify-content-center align-items-center"
                  data-bs-toggle="modal"
                  data-bs-target={`#${modalId ? modalId : null}`}
                  onClick={() => setEditIds(null)}
                >
                  <i className="fas fa-plus text-light"></i>
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* جدول داده‌ها */}

      {tableData.length == 0 ? (
        <SpinerLoader />
      ) : (
        <table className="table table-responsive text-center table-hover table-bordered">
          <thead className="table-secondary">
            <tr>
              {dataInfo.map((item) =>
                item.field ? (
                  <th key={item.field + "_" + item.title}>{item.title}</th>
                ) : (
                  <th key={item.id + "_" + item.title}>
                    {item.title}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {tableData.length < 0 ? (
              <tr>
                <td
                  colSpan={dataInfo.length + (dataInfo.length ? 1 : 0)}
                  className="text-center text-muted"
                >
                  داده‌ای یافت نشد
                </td>
              </tr>
            ) : (
              tableData.map((row) => (
                <tr
                  key={row.id}
                  className={`${editId?.id == row.id && "bg-blue-700/30"}`}
                >
                  {dataInfo.map((item) =>
                    item.field ? (
                      <td key={item.id + "_" + item.field}>
                        {row[item.field]}
                      </td>
                    ) : (
                      <td key={item.id + "_" + item.title}>
                        {item.elements(row)}
                      </td>
                    )
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}

      {/* صفحه‌بندی */}
      {totalPages > 1 && (
        <nav
          aria-label="Page navigation"
          className="d-flex justify-content-center"
        >
          <ul className="pagination dir_ltr">
            <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
              <a className="page-link" href="#" onClick={handlePrev}>
                &raquo;
              </a>
            </li>

            {pages.map((i) => (
              <li key={i} className="page-item">
                <a
                  className={`page-link ${
                    currentPage === i ? "bg-primary text-light" : ""
                  }`}
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentPage(i);
                  }}
                >
                  {i}
                </a>
              </li>
            ))}

            <li
              className={`page-item ${
                currentPage === totalPages ? "disabled" : ""
              }`}
            >
              <a className="page-link" href="#" onClick={handleNext}>
                &laquo;
              </a>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
};

export default PageTable;
