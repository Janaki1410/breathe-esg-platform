import MainLayout from '../layouts/MainLayout'

export default function AuditPage() {

  return (
    <MainLayout>

      <h1 className='text-3xl font-bold mb-6'>
        Audit Logs
      </h1>

      <div className='bg-white p-5 rounded shadow'>

        <table className='w-full'>

          <thead>

            <tr className='border-b'>
              <th className='p-3 text-left'>Record</th>
              <th className='p-3 text-left'>Action</th>
              <th className='p-3 text-left'>User</th>
              <th className='p-3 text-left'>Timestamp</th>
            </tr>

          </thead>

          <tbody>

            <tr className='border-b'>
              <td className='p-3'>#12</td>
              <td className='p-3'>Approved</td>
              <td className='p-3'>Admin</td>
              <td className='p-3'>2026-05-28</td>
            </tr>

          </tbody>

        </table>

      </div>

    </MainLayout>
  )
}