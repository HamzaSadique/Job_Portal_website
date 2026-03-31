import React, { useEffect, useState } from 'react'
import Navbar from './shared/Navbar'
import FilterCard from './FilterCard'
import Job from './Job'
import { useSelector } from 'react-redux';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import Footer from './Footer';

const Jobs = () => {
    const { allJobs, searchedQuery } = useSelector(store => store.job);
    const [filterJobs, setFilterJobs] =useState();

 useEffect(() => {
   const parseSalaryValue = (str) => {
     const s = (str || '').toString().toLowerCase();
     const m = s.match(/[\d.]+/);
     if (!m) return 0;
     const num = parseFloat(m[0]);
     if (s.includes('lakh') || s.includes('lac') || s.includes('lpa') || /\bl\b/.test(s)) return num; // already in LPA
     if (s.includes('k')) return num / 100; // 40k -> 0.4 LPA
     // fallback: if big number assume it's in thousands, else assume LPA
     return num > 10 ? num / 100 : num;
   };

   const parseSalaryRange = (q) => {
     const raw = q.toLowerCase().replace('salary:', '').trim();
     const parts = raw.includes('-') ? raw.split('-') : raw.split('to');
     if (parts.length === 1) {
       const v = parseSalaryValue(parts[0]);
       return [0, v];
     }
     const a = parseSalaryValue(parts[0]);
     const b = parseSalaryValue(parts[1]);
     return [Math.min(a, b), Math.max(a, b)];
   };

   if (searchedQuery) {
     const sq = searchedQuery.toLowerCase().trim();
     const isSalaryQuery =
       sq.startsWith('salary:') ||
       /\d+(?:\s*-\s*\d+|\s+to\s+\d+)/.test(sq) ||
       /k|lakh|lac|lpa/.test(sq);

     const filtered = allJobs.filter((job) => {
       if (isSalaryQuery) {
         const [min, max] = parseSalaryRange(sq);
         const jobSal = parseSalaryValue(job.salary?.toString() || '0');
         return jobSal >= min && jobSal <= max;
       }
       return (
         job.title.toLowerCase().includes(sq) ||
         job.description.toLowerCase().includes(sq) ||
         job.location.toLowerCase().includes(sq) ||
         job.salary.toString().toLowerCase().includes(sq)
       );
     });
     // eslint-disable-next-line react-hooks/set-state-in-effect
     setFilterJobs(filtered);
   } else {
     setFilterJobs(allJobs);
   }
 }, [searchedQuery, allJobs]);
    return (
        <div>
            <Navbar />
            <div className='max-w-7xl mx-auto mt-5'>
                <div className='flex gap-5'>
                    <div className='w-20%'>
                        <FilterCard />
                    </div>
                    {
                        filterJobs?.length === 0 ? <span>Job not found</span> : (
                            <div className='flex-1 h-[88vh] overflow-y-auto pb-5'>
                                <div className='grid grid-cols-3 gap-4'>
                                    {
                                        filterJobs?.map((job) => (
                                            <motion.div
                                            initial={{opacity:0, x:100}}
                                            animate={{opacity:1, x:0}}
                                            exit={{opacity:0, x:100}}
                                            transition={{duration:0.3}}
                                            key={job?._id}>
                                                <Job job={job} />
                                            </motion.div>
                                        ))
                                    }

                                </div>
                            </div>
                        )
                    }
                </div>
            </div>
            <Footer />
        </div>
    )
}
export default Jobs
