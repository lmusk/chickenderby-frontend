import React from 'react';
import BootstrapTable from 'react-bootstrap-table-next';

import './styles.css';

const data = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }];

export function BawkStakingTable2() {
  const columns = [

    {
      dataField: 'name',
      text: '',
      formatter: (cellContent: any, row: any) => (
        <div className="text-left">
          <h4>Company Name</h4>
          <p>992 Stakers</p>
        </div>
      ),
    },
    {
      dataField: 'earnings',
      text: '',
      formatter: (cellContent: any, row: any) => (
        <div>
          <h5>0.00</h5>
          <p>Total Track Earnings</p>
        </div>
      ),
    },
    {
      dataField: 'majority',
      text: '',
      formatter: (cellContent: any, row: any) => (
        <div>
          <h5>-12.06%</h5>
          <p>Majority Stake</p>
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
      dataField: 'yourStake',
      text: '',
      formatter: (cellContent: any, row: any) => (
        <div>
          <h5>0%</h5>
          <p>Your Stake</p>
        </div>
      ),
    },
    {
      dataField: 'yourPayout',
      text: '',
      formatter: (cellContent: any, row: any) => (
        <div>
          <h5>0.00</h5>
          <p>Your Season Payout</p>
        </div>
      ),
    },
    {
      dataField: 'yourStakeAmount',
      text: '',
      formatter: (cellContent: any, row: any) => (
        <div>
          <h5>0.00</h5>
          <p>Your Stake</p>
        </div>
      ),
    },
    {
      dataField: 'yourStakeAmount',
      text: '',
      formatter: (cellContent: any, row: any) => (
        <div className="edit-stake">
          <p>Edit Stake</p>
          <div className="edit-stake-wrap">
            <i className="fa fa-edit" />
            <input
              placeholder="0.00"
            />
            <div className="add-max-btn">
              Add Max
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div>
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
      <div className="bawk-staking-table-footer">
        <div className="flex justify-end">
          <div>
            <h5>0.00</h5>
            <p>Total Season Payout</p>
          </div>
          <div className="ml-4">
            <h5>0.00</h5>
            <p>Updated Stake Amount</p>
          </div>
          <div className="ml-4">
            <h5>0.00</h5>
            <p>Updated Balance</p>
          </div>
        </div>
        <div className="update-btn">Update Staking</div>
      </div>
    </div>
  );
}
