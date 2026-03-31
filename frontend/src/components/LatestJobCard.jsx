import React from 'react'
import { Badge } from './ui/badge'
import { useNavigate } from 'react-router-dom';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Bookmark } from 'lucide-react';

const LatestJobCard = ({ job }) => {
    const navigate = useNavigate();

    return (
        <div 
            onClick={() => navigate(`/description/${job?._id}`)} 
            className='p-5 rounded-md shadow-xl bg-white border border-gray-100 cursor-pointer flex flex-col gap-3'>

          
            <div className='flex items-center gap-4'>
                <Avatar className="w-12 h-12 border border-gray-100">
                    <AvatarImage src={job?.company?.logo} alt={job?.company?.name} />
                    <AvatarFallback className="bg-gray-100 text-[#6A38C2] font-bold">
                        {job?.company?.name?.charAt(0) || 'C'}
                    </AvatarFallback>
                </Avatar>
                <div className='text-left'>
                    <h1 className='font-bold text-lg text-gray-800 leading-tight'>{job?.company?.name}</h1>
                    <p className='text-sm text-gray-500'>Pakistan</p>
                </div>
            </div>

         
            <div className='text-left'>
                <h1 className='font-bold text-xl my-2 text-[#1f2937]'>{job?.title}</h1>
                <p className='text-sm text-gray-600 line-clamp-2 leading-relaxed'>
                    {job?.description}
                </p>
            </div>

          
            <div className='flex flex-wrap items-center gap-2 mt-2'>
                <Badge className='text-blue-700 font-bold border-blue-100' variant='outline'>
                    {job?.position} Positions
                </Badge>
                <Badge className='text-[#F83002] font-bold border-red-100' variant='outline'>
                    {job?.jobType}
                </Badge>
                <Badge className='text-[#7209b7] font-bold border-purple-100' variant='outline'>
                    {job?.salary}LPA
                </Badge>
            </div>
        </div>
    )
}

export default LatestJobCard;