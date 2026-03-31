import React, {  useEffect, useState} from 'react'
import Navbar from '../shared/Navbar'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import AdminJobsTable from './AdminJobsTable'
import useGetAllAdminJobs from '@/hooks/useGetAllAdminJobs'
import { setSearchJobByText } from '@/redux/jobSlice'

const AdminJobs = () => {
    useGetAllAdminJobs();
    const[input, setInput] = useState("");
    const navigate=useNavigate();
    const dispatch = useDispatch();
    useEffect(()=>{
        dispatch(setSearchJobByText(input));
    },[input,dispatch])

    return (
        <div>
            <Navbar />
            <div className=" max-w-6xl mx-auto my-10">
                <div className=' flex items-center justify-between mr-23 my-5 px-5'>
                    <Input
                        className='w-64 ml-25'
                        placeholder='filter by name, role'
                        onChange={(e)=>setInput(e.target.value)}
                    />
                    <Button onClick={()=>navigate("/admin/jobs/create")} className='bg-black text-white'> New Jobs</Button>
                </div>
              <AdminJobsTable/>
            </div>
        </div>
    )
}

export default AdminJobs
