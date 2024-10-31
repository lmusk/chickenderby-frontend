import React from 'react';
import ReactPaginate from 'react-paginate';

import './styles.css';
import { useTranslation } from 'react-i18next';

export function Pagination({
  count,
  page,
  rowsPerPage,
  rowsPerPageOptions = [5, 10, 15],
  onChange,
}: {
  count: number;
  page: number;
  rowsPerPage: number;
  rowsPerPageOptions: number[];
  onChange: ({
    // eslint-disable-next-line @typescript-eslint/no-shadow
    page,
    // eslint-disable-next-line @typescript-eslint/no-shadow
    rowsPerPage,
  }: {
    page: number;
    rowsPerPage: number;
  }) => void;
}) {
  const pageCount = Math.ceil(count / rowsPerPage);

  const onPageChange = ({ selected }) => {
    onChange({ page: selected, rowsPerPage });
  };

  const onPerPageOptionChange = (value: string) => {
    onChange({ page: 0, rowsPerPage: Number(value) });
  };
  const { t } = useTranslation('translation', { keyPrefix: 'COMPONENTS.PAGINATION' });

  return (
    <div className="pagination-container">
      <ReactPaginate
        className="pagination"
        breakLabel="..."
        nextLabel={<span className="fa fa-angle-right" />}
        forcePage={page}
        onPageChange={onPageChange}
        pageRangeDisplayed={2}
        pageCount={pageCount}
        previousLabel={<span className="fa fa-angle-left" />}
        renderOnZeroPageCount={null}
      />
      <div className="form-group per-page-count-selector">
        <label>{t('SHOW')}</label>
        <select
          className="form-control"
          value={rowsPerPage}
          onChange={(e) => onPerPageOptionChange(e.target.value)}
        >
          {rowsPerPageOptions.map((option) => (
            <option value={option} key={option}>
              {option}
              {' '}
              {t('ROWS')}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
