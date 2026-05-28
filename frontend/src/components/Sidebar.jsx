import { Link } from 'react-router-dom'
import {
  FaHome,
  FaUpload,
  FaCheckCircle,
  FaHistory
} from 'react-icons/fa'

export default function Sidebar() {
  return (
    <div className='w-64 h-screen bg-[#0f172a] text-white p-5 fixed'>

      <h1 className='text-2xl font-bold mb-10'>
        Breathe ESG
      </h1>

      <div className='flex flex-col gap-5'>

        <Link
          to='/'
          className='flex items-center gap-3 hover:text-blue-400'
        >
          <FaHome />
          Dashboard
        </Link>

        <Link
          to='/upload'
          className='flex items-center gap-3 hover:text-blue-400'
        >
          <FaUpload />
          Upload Data
        </Link>

        <Link
          to='/review'
          className='flex items-center gap-3 hover:text-blue-400'
        >
          <FaCheckCircle />
          Review Records
        </Link>

        <Link
          to='/audit'
          className='flex items-center gap-3 hover:text-blue-400'
        >
          <FaHistory />
          Audit Logs
        </Link>

      </div>
    </div>
  )
}