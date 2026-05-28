import Sidebar from '../components/Sidebar'

export default function MainLayout({ children }) {
  return (
    <div className='flex'>

      <Sidebar />

      <div className='ml-64 w-full min-h-screen p-6'>
        {children}
      </div>

    </div>
  )
}