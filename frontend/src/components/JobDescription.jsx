import React, { useEffect, useState } from 'react'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from '@/utils/constant';
import { setSingleJob } from '@/redux/jobSlice';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import Navbar from './shared/Navbar';
import { Briefcase, MapPin, Users, Clock } from 'lucide-react';

const JobDescription = () => {
    const { singleJob } = useSelector(store => store.job);
    const { user } = useSelector(store => store.auth);
    const isInitiallyApplied = singleJob?.applications?.some(application => application.applicant === user?._id) || false;
    const [isApplied, setIsApplied] = useState(isInitiallyApplied);

    const params = useParams();
    const jobId = params.id;
    const dispatch = useDispatch();

    const applyJobHandler = async () => {
        try {
            const res = await axios.get(`${APPLICATION_API_END_POINT}/apply/${jobId}`, { withCredentials: true });
            if (res.data.success) {
                setIsApplied(true);
                const updatedSingleJob = {
                    ...singleJob,
                    applications: [...singleJob.applications, { applicant: user?._id }]
                }
                dispatch(setSingleJob(updatedSingleJob));
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response.data.message);
        }
    }

    useEffect(() => {
        const fetchSingleJob = async () => {
            try {
                const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, { withCredentials: true });
                if (res.data.success) {
                    dispatch(setSingleJob(res.data.job));
                    setIsApplied(res.data.job.applications?.some(application => application.applicant === user?._id))
                }
            } catch (error) {
                console.log(error);
            }
        }
        fetchSingleJob();
    }, [jobId, dispatch, user?._id]);

    return (
        <div className="bg-gray-50 min-h-screen">
            <Navbar />

            <div className='max-w-5xl mx-auto px-4 py-8'>

                {/* Header Card */}
                <div className='bg-white border  border-slate-200 rounded-2xl p-8 shadow-sm mb-6'>
                    <div className='flex flex-col md:flex-row md:items-start md:justify-between gap-6'>
                        <div className='flex-1'>
                            <h1 className='font-bold text-3xl text-slate-900 mb-3 text-left'>{singleJob?.title}</h1>
                            <p className='text-lg text-slate-600 mb-4 '>{singleJob?.company?.name}</p>

                            {/* Badges */}
                            <div className='flex flex-wrap items-center gap-2'>
                                <Badge className={'text-blue-700 font-bold'} variant='ghost font-medium border-0 px-4 py-1.5'>
                                    {singleJob?.position} Positions
                                </Badge>
                                <Badge className={'text-[#F83002] font-bold'} variant='ghost'>
                                    {singleJob?.jobType}
                                </Badge>
                                <Badge className={'text-[#7209b7] font-bold'} variant='ghost'>
                                    {singleJob?.salary} LPA
                                </Badge>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Quick Info Cards */}
                <div className='grid md:grid-cols-3 gap-4 mb-6'>
                    <div className='bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-3'>
                        <div className='bg-[#EEE9FF] p-3 rounded-lg'>
                            <MapPin className='text-[#6A38C2]' size={20} />
                        </div>
                        <div>
                            <p className='text-xs text-slate-500'>Location</p>
                            <p className='font-semibold text-slate-900'>{singleJob?.location}</p>
                        </div>
                    </div>

                    <div className='bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-3'>
                        <div className='bg-[#EEE9FF] p-3 rounded-lg'>
                            <Clock className='text-[#6A38C2]' size={20} />
                        </div>
                        <div className='flex flex-col'>
                            <p className='text-xs text-slate-500'>Experience</p>
                            <p className='font-semibold text-slate-900'>
                                {singleJob?.experienceLevel} years
                            </p>
                        </div>
                    </div>

                    <div className='bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-3'>
                        <div className='bg-[#EEE9FF] p-3 rounded-lg'>
                            <Users className='text-[#6A38C2]' size={20} />
                        </div>
                        <div>
                            <p className='text-xs text-slate-500'>Applicants</p>
                            <p className='font-semibold text-slate-900'>{singleJob?.applications?.length || 0}</p>
                        </div>
                    </div>
                </div>

                {/* Main Content Card */}
                <div className='bg-white border border-slate-200 rounded-2xl p-8 shadow-sm'>

                    {/* Job Description Section */}
                    <div className='mb-8'>
                        <h2 className='text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2'>
                            <Briefcase className='text-[#6A38C2]' size={24} />
                            Job Description
                        </h2>
                        <p className='text-slate-700 leading-relaxed'>{singleJob?.description}</p>
                    </div>

                    {/* Divider */}
                    <div className='border-t border-slate-200 my-6'></div>

                    {/* Job Details Section */}
                    <div>
                        <h2 className='text-2xl font-bold text-slate-900 mb-6'>Job Details</h2>

                        <div className='space-y-4'>
                            <div className='flex items-start gap-3'>
                                <span className='font-semibold text-slate-900 min-w-35'>Role:</span>
                                <span className='text-slate-700'>{singleJob?.title}</span>
                            </div>

                            <div className='flex items-start gap-3'>
                                <span className='font-semibold text-slate-900 min-w-35'>Location:</span>
                                <span className='text-slate-700'>{singleJob?.location}</span>
                            </div>

                            <div className='flex items-start gap-3'>
                                <span className='font-semibold text-slate-900 min-w-35'>Experience:</span>
                                <span className='text-slate-700'>{singleJob?.experience} years</span>
                            </div>

                            <div className='flex items-start gap-3'>
                                <span className='font-semibold text-slate-900 min-w-35'>Salary:</span>
                                <span className='text-slate-700'>{singleJob?.salary} LPA</span>
                            </div>

                            <div className='flex items-start gap-3'>
                                <span className='font-semibold text-slate-900 min-w-35'>Job Type:</span>
                                <span className='text-slate-700'>{singleJob?.jobType}</span>
                            </div>

                            <div className='flex items-start gap-3'>
                                <span className='font-semibold text-slate-900 min-w-35'>Posted Date:</span>
                                <span className='text-slate-700'>
                                    {singleJob?.createdAt ? new Date(singleJob.createdAt).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    }) : 'N/A'}
                                </span>
                            </div>

                            <div className='flex items-start gap-3'>
                                <span className='font-semibold text-slate-900 min-w-35'>Total Applicants:</span>
                                <span className='text-slate-700'>{singleJob?.applications?.length || 0}</span>
                            </div>
                        </div>
                    </div>

                    {/* Requirements Section (if you have it) */}
                    {singleJob?.requirements && singleJob?.requirements.length > 0 && (
                        <>
                            <div className='border-t border-slate-200 my-6'></div>
                            <div>
                                <h2 className='text-2xl font-bold text-slate-900 mb-4'>Requirements</h2>
                                <ul className='space-y-2'>
                                    {singleJob.requirements.map((req, index) => (
                                        <li key={index} className='flex items-start gap-2 text-slate-700'>
                                            <span className='text-[#6A38C2] mt-1'>•</span>
                                            <span>{req}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </>
                    )}

                    {/* Apply Button (Bottom) */}
                    <div className='border-t border-slate-200 mt-8 pt-6'>
                        <Button
                            onClick={isApplied ? null : applyJobHandler}
                            disabled={isApplied}
                            className={`w-full md:w-auto min-w-50 h-12 text-base font-semibold transition-all ${isApplied
                                ? 'bg-slate-400 text-white cursor-not-allowed hover:bg-slate-400'
                                : 'bg-[#6A38C2] text-white hover:bg-[#5b30a6]'
                                }`}
                        >
                            {isApplied ? 'Already Applied' : 'Apply for this Position'}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default JobDescription