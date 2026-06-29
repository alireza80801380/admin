import React from "react";
import SpinerLoader from "./SpinerLoader";
import { useNavigate } from "react-router";

const navigation = 2;

const PaginatedTableData = ({
  productData,
  dataInfo,
  totalPage,
  pageCount,
  loading,
  setPageCount,
  search,
  isNavigate,
  modal,
}) => {
  const navigate = useNavigate();
  const handlePrev = (e) => {
    e.preventDefault();
    if (pageCount > 1) setPageCount((perv) => perv - 1);
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (pageCount < totalPage.length) setPageCount((perv) => perv + 1);
  };

  let time;
  const handelSearch = (e) => {
    let char = e.target.value;
    if (e.target.value) {
      clearTimeout(time);
      time = setTimeout(() => {
        search(char);
      }, 2000);
    } else {
      search(null);
    }
  };

  return (
    <div className="flex flex-col items-center">
      {/* جستجو */}
      <div className="w-full flex justify-between items-center mb-4">
        <div className="flex w-3/12" style={{ direction: "ltr" }}>
          <input
            type="text"
            className="form-control"
            placeholder="قسمتی از عنوان را وارد کنید"
            onChange={(e) => handelSearch(e)}
          />
          <span className="input-group-text">جستجو</span>
        </div>
        <div>
          <div className="col-2 col-md-6 col-lg-4 d-flex justify-content-end">
            <button
              className="btn btn-success d-flex justify-content-center align-items-center"
              data-bs-toggle="modal"
              data-bs-target={`${modal || "#add_product_modal"}`}
              onClick={() => {
                navigate(isNavigate);
              }}
            >
              <i className="fas fa-plus text-light"></i>
            </button>
          </div>
        </div>
      </div>

      {/* جدول داده‌ها */}
      {loading ? (
        <SpinerLoader />
      ) : (
        <table className="table table-responsive text-center table-hover table-bordered">
          <thead className="table-secondary">
            <tr>
              {dataInfo.map((item) => (
                <th key={item.title + "q"}>{item.title}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {productData.map((item) => (
              <tr key={item.id}>
                {dataInfo.map((info) =>
                  info.field ? (
                    <td key={info.title + "q"}>{item[info.field]}</td>
                  ) : (
                    <td key={info.title + "q"}>{info.elements(item)}</td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {totalPage.length > 1 && !loading && (
        <nav
          aria-label="Page navigation"
          className="d-flex justify-content-center"
        >
          <ul className="pagination dir_ltr">
            <li className={`page-item ${pageCount === 1 ? "disabled" : ""}`}>
              <a className="page-link" href="#" onClick={handlePrev}>
                &raquo;
              </a>
            </li>
            {navigation > 0 && pageCount > navigation + 1 && (
              <li className="page-item mr-4">
                <a
                  className="page-link"
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setPageCount(1);
                  }}
                >
                  1
                </a>
              </li>
            )}
            {totalPage.map((i) => (
              <li key={i} className="page-item">
                {navigation > 0 &&
                  i > pageCount - navigation &&
                  i < pageCount + navigation && (
                    <a
                      className={`page-link ${
                        pageCount === i ? "bg-primary text-light" : ""
                      }`}
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        setPageCount(i);
                      }}
                    >
                      {i}
                    </a>
                  )}
              </li>
            ))}

            {navigation > 0 && pageCount < totalPage.length - navigation && (
              <li className="page-item ml-4">
                <a
                  className="page-link"
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    setPageCount(totalPage.length);
                  }}
                >
                  {totalPage.length}
                </a>
              </li>
            )}

            <li
              className={`page-item ${
                pageCount === totalPage.length ? "disabled" : ""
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

export default PaginatedTableData;
