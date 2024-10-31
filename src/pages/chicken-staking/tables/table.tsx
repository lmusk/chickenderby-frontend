import React from 'react';
import BootstrapTable from 'react-bootstrap-table-next';

import './styles.css';

const data = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }, { id: 6 }];

export function BawkStakingTable() {
  const columns = [

    {
      dataField: 'name',
      text: '',
      formatter: (cellContent: any, row: any) => (
        <div className="column-name">
          <div className="temp-image" />
          <div>
            <h4>Company Name</h4>
            <p>Location</p>
            <p>Majority Shareholder: Name(1)%</p>
          </div>
        </div>
      ),
    },
    {
      dataField: 'myStake',
      text: '',
      formatter: (cellContent: any, row: any) => (
        <div>
          <h5>0.00</h5>
          <p>My Stake</p>
        </div>
      ),
    },
    {
      dataField: 'totalStake',
      text: '',
      formatter: (cellContent: any, row: any) => (
        <div>
          <h5>1,00,000</h5>
          <p>Total Stake</p>
        </div>
      ),
    },
    {
      dataField: 'stakes',
      text: '',
      formatter: (cellContent: any, row: any) => (
        <div>
          <h5>100</h5>
          <p>States</p>
        </div>
      ),
    },
    {
      dataField: 'currentSeason',
      text: '',
      formatter: (cellContent: any, row: any) => (
        <div>
          <h5>1,00,000</h5>
          <p>Current Season EArning</p>
        </div>
      ),
    },
  ];

  return (
    <BootstrapTable
      // striped
      // hover
      keyField="id"
      // remote={{ sort: true }}
      // onTableChange={handleTableChange}
      data={data}
      bordered={false}
      columns={columns}
      classes="bawk-staking-table"
    />
  );
}
