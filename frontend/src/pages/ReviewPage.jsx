import MainLayout from '../layouts/MainLayout'

export default function ReviewPage() {

  const records = [
    {
      id: 1,
      source: 'SAP',
      scope: 'Scope 1',
      suspicious: true,
      status: 'Pending'
    },
    {
      id: 2,
      source: 'Travel',
      scope: 'Scope 3',
      suspicious: false,
      status: 'Pending'
    }
  ]

  return (
    <MainLayout>

      <h1 className='text-3xl font-bold mb-6'>
        Review Records
      </h1>

      <div className='bg-white rounded shadow p-5'>

        <table className='w-full'>

          <thead>

            <tr className='border-b'>
              <th className='p-3 text-left'>ID</th>
              <th className='p-3 text-left'>Source</th>
              <th className='p-3 text-left'>Scope</th>
              <th className='p-3 text-left'>Flag</th>
              <th className='p-3 text-left'>Action</th>
            </tr>

          </thead>

          <tbody>

            {records.map((record) => (

              <tr
                key={record.id}
                className='border-b'
              >

                <td className='p-3'>{record.id}</td>

                <td className='p-3'>{record.source}</td>

                <td className='p-3'>{record.scope}</td>

                <td className='p-3'>

                  {record.suspicious ? (
                    <span className='text-red-600 font-bold'>
                      Suspicious
                    </span>
                  ) : (
                    <span className='text-green-600'>
                      Normal
                    </span>
                  )}

                </td>

                <td className='p-3 flex gap-3'>

                  <button className='bg-green-600 text-white px-4 py-1 rounded'>
                    Approve
                  </button>

                  <button className='bg-red-600 text-white px-4 py-1 rounded'>
                    Reject
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </MainLayout>
  )
}