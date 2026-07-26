function RecentTransactions() {
  return (
    <div>
      <h2>Recent Transactions</h2>

      <table border="1" cellPadding="10">

        <thead>

          <tr>
            <th>Bill No</th>
            <th>Customer</th>
            <th>Amount</th>
          </tr>

        </thead>

        <tbody>

          <tr>
            <td>1001</td>
            <td>Rahul</td>
            <td>₹1200</td>
          </tr>

        </tbody>

      </table>
    </div>
  );
}

export default RecentTransactions;