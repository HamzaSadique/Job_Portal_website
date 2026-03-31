import React, { useState, useEffect } from 'react'
import { Label } from '../ui/label'
import { Input } from '../ui/input'
import Navbar from '../shared/Navbar';
import { useSelector } from 'react-redux';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Button } from '../ui/button';
import axios from 'axios';

import { toast } from 'sonner';
import { useNavigate, useParams } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { JOB_API_END_POINT } from '@/utils/constant';

const PostJob = () => {
  const [input, setInput] = useState({
    title: "",
    description: "",
    salary: "",
    location: "",
    jobType: "",
    experience: "",
    position: "",
    companyId: "",
    requirements: "",
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { id } = useParams(); 
  const { companies } = useSelector(store => store.company);

  useEffect(() => {
    const fetchSingleJob = async () => {
      if (id) {
        try {
          const res = await axios.get(`${JOB_API_END_POINT}/get/${id}`, { withCredentials: true });
          if (res.data.success) {
            const job = res.data.job;
            setInput({
              title: job.title || "",
              description: job.description || "",
              salary: job.salary || "",
              location: job.location || "",
              jobType: job.jobType || "",
              experience: job.experience || "",
              position: job.position || "",
              companyId: job.company?._id || job.company || "",
              requirements: Array.isArray(job.requirements) ? job.requirements.join(",") : job.requirements || "",
            });
          }
        } catch (error) {
          console.log(error);
          toast.error("Data load nahi ho saka");
        }
      }
    };
    fetchSingleJob();
  }, [id]);

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const selectChangeHandler = (value) => {
    const selectcompany = companies.find((company) => company.name.toLowerCase() === value);
    if (selectcompany) {
      setInput({ ...input, companyId: selectcompany._id });
    }
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      
      const url = id ? `${JOB_API_END_POINT}/update/${id}` : `${JOB_API_END_POINT}/post`;
      const method = id ? 'put' : 'post';

      const res = await axios[method](url, input, {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true
      });

      if (res.data.success) {
        toast.success(res.data.message);
        navigate('/admin/jobs');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className='flex items-center justify-center w-screen my-5'>
        <form onSubmit={submitHandler} className='p-8 max-w-4xl border border-gray-200 shadow-lg rounded-md bg-white overflow-visible'>
          <div className='grid grid-cols-2 gap-4'>
            <div>
              <Label>Title</Label>
              <Input type="text" name="title" value={input.title} onChange={changeEventHandler} className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1" />
            </div>
            <div>
              <Label>Description</Label>
              <Input type="text" name="description" value={input.description} onChange={changeEventHandler} className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1" />
            </div>
            <div>
              <Label>Requirements</Label>
              <Input type="text" name="requirements" value={input.requirements} onChange={changeEventHandler} className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1" />
            </div>
            <div>
              <Label>Salary</Label>
              <Input type="text" name="salary" value={input.salary} onChange={changeEventHandler} className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1" />
            </div>
            <div>
              <Label>Location</Label>
              <Input type="text" name="location" value={input.location} onChange={changeEventHandler} className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1" />
            </div>
            <div>
              <Label>Job Type</Label>
              <Input type="text" name="jobType" value={input.jobType} onChange={changeEventHandler} className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1" />
            </div>
            <div>
              <Label>Experience</Label>
              <Input type="text" name="experience" value={input.experience} onChange={changeEventHandler} className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1" />
            </div>
            <div>
              <Label>No of Position</Label>
              <Input type="number" name="position" value={input.position} onChange={changeEventHandler} className="focus-visible:ring-offset-0 focus-visible:ring-0 my-1" />
            </div>
          </div>

          <div className="mt-4">
            {
              companies.length > 0 && (
                <div className="flex flex-col gap-1 w-1/2">
                  <Label>Select Company</Label>
                  <Select
                    onValueChange={selectChangeHandler}
                    value={companies.find(c => c._id === input.companyId)?.name.toLowerCase()}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a company" />
                    </SelectTrigger>
                    <SelectContent className="bg-white z-50 shadow-md">
                      <SelectGroup>
                        {
                          companies.map((company) => (
                            <SelectItem key={company._id} value={company?.name?.toLowerCase()}>{company.name}</SelectItem>
                          ))
                        }
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              )
            }
          </div>

          {
            loading ?
              <Button className='w-full my-4 bg-red-500 text-white'> <Loader2 className='mr-2 h-4 w-4 animate-spin' /> please wait </Button> :
              <Button type="submit" className="w-full my-4 bg-red-500 text-white hover:bg-red-600 transition-all">
                {id ? "Update Job" : "Post New Job"}
              </Button>
          }
          {
            companies.length === 0 && <p className='text-xs text-red-600 font-bold text-center my-3'>*Please register a company first, before posting a job*</p>
          }
        </form>
      </div>
    </div>
  );
}

export default PostJob;