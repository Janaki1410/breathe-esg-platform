import MainLayout from '../layouts/MainLayout'

export default function Dashboard() {
  return (
    <MainLayout>

      <h1 className='text-3xl font-bold mb-6'>
        ESG Dashboard
      </h1>

      <div className='grid grid-cols-4 gap-6 mb-8'>

        <div className='bg-white p-5 rounded shadow'>
          <h2 className='text-gray-500'>Total Uploads</h2>
          <p className='text-3xl font-bold mt-2'>128</p>
        </div>

        <div className='bg-white p-5 rounded shadow'>
          <h2 className='text-gray-500'>Pending Reviews</h2>
          <p className='text-3xl font-bold mt-2 text-yellow-500'>
            32
          </p>
        </div>

        <div className='bg-white p-5 rounded shadow'>
          <h2 className='text-gray-500'>Approved</h2>
          <p className='text-3xl font-bold mt-2 text-green-500'>
            80
          </p>
        </div>

        <div className='bg-white p-5 rounded shadow'>
          <h2 className='text-gray-500'>Suspicious Rows</h2>
          <p className='text-3xl font-bold mt-2 text-red-500'>
            16
          </p>
        </div>

      </div>

      <div className='bg-white rounded shadow p-5'>

        <h2 className='text-xl font-bold mb-4'>
          Recent Uploads
        </h2>

        <table className='w-full'>

          <thead>
            <tr className='border-b'>
              <th className='text-left p-3'>Source</th>
              <th className='text-left p-3'>Company</th>
              <th className='text-left p-3'>Status</th>
              <th className='text-left p-3'>Date</th>
            </tr>
          </thead>

          <tbody>

            <tr className='border-b'>
              <td className='p-3'>SAP</td>
              <td className='p-3'>Tesla</td>
              <td className='p-3 text-green-600'>Processed</td>
              <td className='p-3'>2026-05-28</td>
            </tr>

            <tr className='border-b'>
              <td className='p-3'>Utility</td>
              <td className='p-3'>Infosys</td>
              <td className='p-3 text-yellow-500'>Pending</td>
              <td className='p-3'>2026-05-28</td>
            </tr>

          </tbody>

        </table>

      </div>

    </MainLayout>
  )
}